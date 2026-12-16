/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

    async function getData() {

      // Define variables to store data
      const state = [];
      const positive = [];
      const hospitalized = [];
    
      let total_positive = 0;
      let total_hospitalized = 0;

      const tbodyEl = document.querySelector("tbody"); // Select the <tbody> element
      // querySelector retrieves an element using any valid CSS selector (class, id, or tag)
      // This returns a node list which supports array methods such as forEach
      // Newer method compared to getElementById()
      // Grabs the first element that matches the criteria

      // getElementById() is another option but it only selects by id
      // getElementById() returns an HTML collection that will change as the DoM changes
      const averagesEl = document.getElementById("averages");

      const data = await fetch('covid19.json') // fetch data
        .then(data => data.json())
        .then(data => {
            //console.log(data);

            // Push data into the HTML table and add the rows one at a time
            for (let i = 0; i < data.length; i++) {
                state.push(data[i].state);
                positive.push(data[i].positive);
                hospitalized.push(data[i].hospitalizedCurrently);
                
                // Add data to the totals
                total_positive += data[i].positive;
                total_hospitalized += data[i].hospitalizedCurrently;
                console.log(state[i], positive[i], hospitalized[i]);
                  
                // Dynamically add table rows using string interpolation
                tbodyEl.innerHTML += `
                  <tr>
                      <td class="state">${state[i]}</td>
                      <td class="positives">${positive[i]}</td>
                      <td class="hospitalized">${hospitalized[i]}</td>
                  </tr>
              `;
            }
        });
      
      // Calculate the averages to the nearest whole number and print them
      const average_positive = total_positive / positive.length;
      const average_hospitalized = total_hospitalized / hospitalized.length;
      console.log(`Average Number of Positive Cases: ${Math.round(average_positive)}`);
      console.log(`Average Number of Hospitalized Cases: ${Math.round(average_hospitalized)}`);

      averagesEl.innerHTML = `
        <p>Average number of positive cases: ${Math.round(average_positive)}</p>
        <p>Average number of currently hospitalized cases: ${Math.round(average_hospitalized)}</p>
      `;
      
      return {state, positive};
    }

async function createChart()
{
    const data = await getData()
    const lineChart = document.getElementById('lineChart');     // Get the html element that will hold the chart    
    
    const myChart = new Chart(lineChart, 
    {    
        type: 'line',
        data: 
        {                               // Define data
            labels: data.state,        // x-axis labels
            datasets: 
            [ 
                {
                    label:    'COVID-19 Positive Cases',     // Dataset label for legend
                    data:     data.positive,    // Reference to array of y-values
                    fill:     true,           // Fill area under the linechart (true = yes, false = no)
                    backgroundColor:  'rgba(6, 193, 240, 0.35)',    // Color for data marker
                    borderColor:      'rgb(0, 217, 255)',      // Color for data marker border
                    borderWidth:      1,   // Data marker border width
                    tension:          0.2  // Curve the line between points
                },
            ]
        },
        options: 
        {                        // Define display chart display options 
            responsive: true,             // Re-size based on screen size
            maintainAspectRatio: false,
            
            scales: 
            {                     // Display options for x & y axes
                x: 
                {                      // x-axis properties
                    title: 
                    {
                        display: true,
                        text: 'State',     // x-axis title
                        font: 
                        {                   // font properties
                            size: 18
                        },
                        color: 'black'
                    },
                    ticks: 
                    {
                        autoSkip: false,
                        color: 'black',
                        font: 
                        {
                            size: 9
                        }
                    },
                    grid: 
                    {                       // x-axis grid properties
                        color: '#e7e7e7'
                    }
                },
                y: 
                {                              // y-axis properties
                    title: 
                    {
                        display: true,                          
                        text: 'COVID-19 Positive Cases',  // y-axis title
                        color: 'black',     
                        font: 
                        {
                            size: 18
                        },
                    },
                    ticks: 
                    {                  
                        //maxTicksLimit: data.positive.length / 10,    
                        font: 
                        {
                            size: 12
                        },
                        color: 'black'
                    },
                    grid: 
                    {                       // y-axis gridlines
                        color: '#e7e7e7'
                    }
                }
            },
            plugins: 
            {                  // Display options for title and legend
                title: 
                {
                    display: true,
                    text: 'COVID-19 Positive Cases vs. State',
                    font: 
                    {
                        size: 24,
                    },
                    color: '#000000',
                    padding: 
                    {
                        top: 10,
                        bottom: 30
                    }
                }
            }
        }       
    });
}

createChart();