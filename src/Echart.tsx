import ReactECharts from 'echarts-for-react';
const Echart = () => {
    const option = {
  tooltip: {
    trigger: 'item'
  },
  legend: {
    show: false 
  },
  color: ['#25D366'],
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
        { value: 1048, name: 'Whatsapp' },
        
      ]
    }
  ]
};

  return (
    <ReactECharts
    option={option}
      style={{ height: '400px', width: '100%' }}
     
    />
  )
}

export default Echart