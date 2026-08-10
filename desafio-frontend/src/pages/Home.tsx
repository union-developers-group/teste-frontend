import Container from '../layout/Container';
import styles from './Home.module.scss';
import Search from '../layout/Search';

function Home() {
    return (
    <Container>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>Find People</h1>  
      </div>       
      <div className={styles.searchContainer}>
        <Search />
      </div>        
    </Container>
    );
}

export default Home