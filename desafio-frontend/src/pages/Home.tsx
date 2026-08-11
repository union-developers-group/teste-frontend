import Container from '../layout/Container';
import styles from './Home.module.scss';
import Search from '../layout/Search';
import Table from '../layout/Table';

function Home() {
    return (
    <Container>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>Find People</h1>  
      </div>       
      <div className={styles.searchContainer}>
        <Search />
      </div>     
      <div className={styles.tableContainer}>
        <Table />
      </div>     
    </Container>
    );
}

export default Home