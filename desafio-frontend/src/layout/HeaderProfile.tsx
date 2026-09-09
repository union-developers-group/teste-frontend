import styles from './HeaderProfile.module.scss';
import { motion } from "motion/react";

interface HeaderProfile{
   imageUrl: string;
   name: string;
   title: string;
}

interface HeaderProps{
   headerprops: HeaderProfile[];
}

function HeaderProfile({ headerprops = [] }: HeaderProps) {
    return (      
       <header className={styles.headerContainer}>
         {headerprops.map((header, index) => (
          <div key={index}>              
            <motion.img
                  src={header.imageUrl}
                  alt={header.imageUrl}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={styles.img}
               />       
            <div className={styles.PersonalInfo}>               
               <h2 className={styles.Name}>{header.name}</h2>
               <p className={styles.Profission}>{header.title}</p>
            </div>
          </div>
          ))}
       </header>             
    );
}

export default HeaderProfile