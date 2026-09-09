import styles from './LoginInfoProfile.module.scss'

interface LoginInfo{
   username: string;
   password: string;
}

interface LoginProps{
  login: LoginInfo[];
}

function LoginInfoProfile({login = []}: LoginProps){
   return (
     <section className={styles.containerProfile}>
      {login.map((log, index) => (
      <div key={index}> 
        <div>
          <h2 className={styles.topicUsername}>Username</h2> 
          <p className={styles.subtopicUsername}>{log.username}</p>
        </div> 
        <div>  
          <h2 className={styles.topicPassword}>Password</h2>
          <p className={styles.subtopicPassword}>{log.password}</p>
        </div>
      </div> 
     ))}         
   </section>
   ) 
}

export default LoginInfoProfile