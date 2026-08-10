import styles from './Search.module.scss';

function Search() {
    return (      
      <input placeholder="Search people..." className={styles.search} />      
    );
}

export default Search