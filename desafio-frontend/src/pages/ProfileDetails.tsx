import Container from "../layout/Container";
import HeaderProfile from "../layout/HeaderProfile";
import styles from './ProfileDetails.module.scss'

function ProfileDetails() {
    return (      
      <Container>
       <a href="/"><button className={styles.buttonBack}>Back</button></a>
       <HeaderProfile/>               
      </Container>
    );
}

export default ProfileDetails