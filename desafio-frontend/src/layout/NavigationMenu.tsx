import styles from './NavigationMenu.module.scss'
import { useState } from 'react';

interface NavigationProps{
  updateTopic: (id: number) => void; 
}

function NavigationMenu({updateTopic}: NavigationProps) {   
  
  const [selected, setSelected] = useState(0);

  const handleChange = (id: number) => {
    setSelected(id);
    updateTopic(id);
  };

    return (
    <div className={styles.navigationdiv}>
      <input className={styles.page2}
        type="radio"
        name="page-option"
        id="page-0"
        checked={selected === 0}
        onChange={() => handleChange(0)}/>
      <label htmlFor="page-0">Info</label>
      <input className={styles.page1}
        type="radio"
        name="page-option"
        id="page-1"
        checked={selected === 1}
        onChange={() => handleChange(1)}/>
      <label htmlFor="page-1">Location</label>
      <input className={styles.page0}
        type="radio"
        name="page-option"
        id="page-2"
        checked={selected === 2}
        onChange={() => handleChange(2)}/>
      <label htmlFor="page-2">Login</label> 
    </div>    
    );
}

export default NavigationMenu