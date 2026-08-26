import styles from './LocationInfoProfile.module.scss'

interface LocationInfo{
   city: string;
   state: string;
   country: string;
}

interface LocationProps{
  location: LocationInfo[];
}

function LocationInfoProfile({location = []}: LocationProps){
   return (
     <section className={styles.containerProfile}>
      {location.map((loc, index) => (
      <div key={index}>   
      <div>
        <h2 className={styles.topicCity}>City</h2> 
        <p className={styles.subtopicCity}>{loc.city}</p>
      </div> 
      <div>  
        <h2 className={styles.topicState}>State</h2>
        <p className={styles.subtopicState}>{loc.state}</p>
      </div>
      <div>   
        <h2 className={styles.topicCountry}>Country</h2>
        <p className={styles.subtopicCountry}>{loc.country}</p> 
      </div>    
      </div>
      ))}  
   </section>
   ) 
}

export default LocationInfoProfile