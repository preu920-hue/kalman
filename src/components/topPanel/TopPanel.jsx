import { useContext } from "react";
import styles from "./topPanel.module.css";
import { SimulationContext } from "../../context/SimulationContext.jsx";
export const TopPanel = () => {
  const {
    showInstruction,
    setShowInstruction,
    buttonRef,
    screen,
    resetAll,
  } = useContext(SimulationContext);

  const toggleInstruction = () => setShowInstruction(!showInstruction);

  return (
    <div className={styles.Container}>
      <div className={styles.panelContainer}>
        <h1>ECG Denoising using Kalman Filter</h1>
        <div className={styles.buttonContainer}>
          {screen === "simulation" && (
            <>
              <button ref={buttonRef} className={styles.panelButton} onClick={toggleInstruction}>
                <span className={styles.buttonIcon}>ℹ️</span>
              Instructions
              </button>
              <button className={styles.panelButton} onClick={resetAll}>
                <span className={styles.buttonIcon}>↺</span>
                Reset
              </button>
              {/* <button
                id="guideButton"
                className={styles.panelButton}
                onClick={toggleGuide}
                style={{ backgroundColor: guideActive ? "#2ecc71" : "" }}
              >
                <span className={styles.buttonIcon}>🚀</span>
                Guided Tutor
              </button> */}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
