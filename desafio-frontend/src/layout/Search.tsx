import styles from './Search.module.scss';

interface SearchProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Search({ value, onChange }: SearchProps) {   
    return (      
      <input        
        type="search"
        value={value}
        placeholder="Search people..." 
        className={styles.search} 
        onChange={onChange}            
      />     
    );
}

export default Search