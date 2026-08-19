import Container from "../layout/Container";
import HeaderProfile from "../layout/HeaderProfile";
import InfoProfile from "../layout/InfoProfile";
import NavigationMenu from "../layout/NavigationMenu";
import styles from './ProfileDetails.module.scss'

function ProfileDetails() {
    return (      
      <Container>
       <a href="/"><button className={styles.buttonBack}>Back</button></a>
       <HeaderProfile/>    
       <div className={styles.line}></div>
       <NavigationMenu/>    
       <InfoProfile/>       
      </Container>
    );
}

export default ProfileDetails