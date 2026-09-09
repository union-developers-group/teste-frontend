import styles from './InfoProfile.module.scss'

interface InfoProfile{  
  firstName: string;
  lastName: string;
  title: string;
  date: string;
  age: number;
}

interface InfoProps{
  information: InfoProfile[];
}

function InfoProfile({information = []}: InfoProps){
   return (
     <section className={styles.containerProfile}>
      {information.map((info, index) => (
      <div key={index}>  
        <div>
          <h2 className={styles.topicName}>First Name</h2> 
          <p className={styles.subtopicName}>{info.firstName}</p>
        </div> 
        <div>  
          <h2 className={styles.topicLastName}>Last Name</h2>
          <p className={styles.subtopicLastName}>{info.lastName}</p>
        </div>
        <div>   
          <h2 className={styles.topicTitle}>Title</h2>
          <p className={styles.subtopicTitle}>{info.title}</p> 
        </div>
        <div>  
          <h2 className={styles.topicDate}>Date</h2>
          <p className={styles.subtopicDate}>{info.date}</p>
        </div>
        <div>  
          <h2 className={styles.topicAge}>Age</h2>
          <p className={styles.subtopicAge}>{info.age}</p>
        </div> 
      </div>
      ))}  
   </section>   
   ) 
   
}

export default InfoProfile