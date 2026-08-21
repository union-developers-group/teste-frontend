import styles from './HeaderProfile.module.scss';

interface HeaderProfile{
   imageUrl: string;
   name: string;
   title: string;
}

interface HeaderProps{
   headerprops: HeaderProfile[];
}

function HeaderProfile({headerprops}: HeaderProps) {
    return (      
       <header className={styles.headerContainer}>
         {headerprops.map((header, index) => (
          <div key={index}>   
            <img src={header.imageUrl} alt={header.name} className={styles.img} />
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