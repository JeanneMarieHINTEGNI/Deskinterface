import ReactECharts from 'echarts-for-react';

const Pieechart = () => {
    const option2 = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        show: false 
      },
      color: ['#2593ecff'],
      series: [
        {
          name: 'Access From',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            { value: 1048, name: 'Facebook' },
            
          ]
        }
      ]
    };
    
  return (
    <ReactECharts
        option={option2}
          style={{ height: '400px', width: '100%' }}
          
        />
  )
}

export default Pieechart