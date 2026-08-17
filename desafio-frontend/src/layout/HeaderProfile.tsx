import styles from './HeaderProfile.module.scss';
import img from '../../src/assets/imagem.jpg'

function HeaderProfile() {
    return (      
       <header className={styles.headerContainer}>
          <img src={img} alt="img" className={styles.img} />
          <div className={styles.PersonalInfo}>
            <h2 className={styles.Name}>Meu Nome</h2>
            <p className={styles.Profission}>Miss</p>
          </div>
       </header>             
    );
}

export default HeaderProfile