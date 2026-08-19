import styles from './InfoProfile.module.scss'

function InfoProfile(){
   return <section className={styles.containerProfile}>
      <div>
        <h2 className={styles.topicName}>First Name</h2> 
        <p className={styles.subtopicName}>Jennie</p>
      </div> 
      <div>  
        <h2 className={styles.topicLastName}>Last Name</h2>
        <p className={styles.subtopicLastName}>Nichols</p>
      </div>
      <div>   
        <h2 className={styles.topicTitle}>Title</h2>
        <p className={styles.subtopicTitle}>Miss</p> 
      </div>
      <div>  
        <h2 className={styles.topicDate}>Date</h2>
        <p className={styles.subtopicDate}>11/02/2026</p>
      </div>
      <div>  
        <h2 className={styles.topicAge}>Age</h2>
        <p className={styles.subtopicAge}>30</p>
      </div>   
   </section>
}

export default InfoProfile