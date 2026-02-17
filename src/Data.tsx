import React, { useState } from 'react';
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // Fichier CSS principal
import 'react-date-range/dist/theme/default.css'; // Fichier de thème

export default function App() {
  const [state, setState] = useState ([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

  return (
    <div className="App">
      <DateRangePicker
        onChange={item => setState([item.selection])}
        showSelectionPreview={true}
        moveRangeOnFirstSelection={false}
        months={2} 
        ranges={state}
        direction="horizontal"
      />
    </div>
  );
}