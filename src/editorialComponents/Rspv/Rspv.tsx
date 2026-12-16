import RspvForm from '../../microComponents/Rspvform/Rspvform';
import styles from './Rspv.module.scss'

function Rspv() {
  return (
    <section className={styles.rspv} id="rspv">
      <div className={styles.wrapper}>
        <h2 className="h1-unicase">Conferma la tua presenza</h2>
        <p className="body-xl">Ci sarete? Speriamo proprio di sì!</p>
      </div>
      <RspvForm />
    </section>
  );
}

export default Rspv;