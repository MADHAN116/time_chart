import { Pie } from 'react-chartjs-2'
import {Chart as ChartJS, ArcElement, Tooltip,Legend} from 'chart.js'

ChartJS.register(ArcElement,Tooltip,Legend);

interface Props {
  data: {activity: string; hours: number}[]
}

const TimeChart = ({data}:Props) => {

  const chartData={
    labels: data.map((d)=>d.activity),
    datasets:[
      {
        label:"Hours",
        data:data.map((d)=>d.hours),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
          'rgba(255, 99, 132, 0.6)',
        ],
        borderColor: 'rgba(255, 255, 255, 1)',
          borderwidth: 1,
      }
    ]
  }
  return (<Pie data={chartData}/>  )
}

export default TimeChart