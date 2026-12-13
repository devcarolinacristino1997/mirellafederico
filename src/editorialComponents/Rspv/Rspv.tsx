import RspvForm from '../../microComponents/Rspvform/Rspvform';
import styles from './Rspv.module.scss'

function Rspv() {
  return (
    <section className={styles.rspv} id="rspv">
      <div className={styles.wrapper}>
        <h2 className="h1-unicase">RSVP</h2>
        <p className="body-xl">Non vediamo l'ora di condividere con tutti voi il nostro grande giorno. Speriamo di vedervi numerosi.</p>
      </div>
      <RspvForm />
    </section>
  );
}

export default Rspv;