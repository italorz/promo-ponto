import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.footerNavBar}>
      <div className={styles.rectangle1}>
        <p className={styles.a0000}>00:00</p>
      </div>
      <div className={styles.btnHome2}>
        <div className={styles.btnHome} />
        <p className={styles.a}>+</p>
      </div>
      <div className={styles.btnSaida}>
        <div className={styles.btnHome2Saida} />
        <p className={styles.saida}>saida</p>
      </div>
      <div className={styles.btnPausa}>
        <div className={styles.btnHome2Saida2} />
        <p className={styles.pausa01Hora}>pausa 01 hora</p>
      </div>
    </div>
  );
}

export default Component;
