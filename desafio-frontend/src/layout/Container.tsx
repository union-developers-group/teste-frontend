import styles from './Container.module.scss';
import type { ReactNode } from 'react';

interface ContainerProps {
    children: ReactNode; 
    customClass?: string;
}    

function Container({ children, customClass }: ContainerProps) {
    const extraClass = customClass ? (styles[customClass] || customClass) : '';

  return (
    <div className={`${styles.container} ${extraClass}`.trim()}>
      {children}
    </div>
  );
  }

export default Container