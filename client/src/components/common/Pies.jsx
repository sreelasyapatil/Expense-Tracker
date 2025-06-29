import React from 'react'
import { Chart as Chartjs,defaults } from 'chart.js/auto';
import { Pie } from 'react-chartjs-2';
defaults.maintainAspectRatio = false ;
defaults.responsive = true ;

defaults.plugins.title.display = true; 
defaults.plugins.title.align = "start"; 
defaults.plugins.title.font.size = 20; 
defaults.plugins.title.color = "black";

function Pies({labels,data}) {
  return (
    <div>
        <div className='mx-2' style={{
        height:'70vh',
        width:'50vw',
        marginTop:'2px',
        marginBottom:'1.2rem',
        padding:'1rem'
      }} >
          <Pie
            data={{
              labels:labels ,
              datasets:[{
                label:'Amount',
                data :data ,
                backgroundColor: [
                  '#3B4252', // deep slate
                  '#5E81AC', // desaturated blue
                  '#A3BE8C', // muted olive green
                  '#BF616A', // soft crimson
                  '#D08770', // warm amber
                  '#EBCB8B', // golden sand
                  '#B48EAD', // vintage violet
                  '#4C566A', // smoky gray
                  '#7B8BA1', // steel blue
                  '#8FBCBB', // dusty teal
                  '#88C0D0', // cool sky blue
                  '#ECEFF4'  // light mist
                ],
                borderRadius: 5,
                borderWidth: 1,
                barPercentage: 0.7
              }]
            }}
            options={{
              plugins:{
                title:{
                  text: "Pie Chart"
                }
              }
            }}
          >
          </Pie>
        
        </div>
    </div>
  )
}

export default Pies