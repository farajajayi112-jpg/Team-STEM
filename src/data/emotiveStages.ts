export type PresentationMode = 'voice' | 'animation' | 'reading';

export interface EmotiveStage {
  id: string;
  stageNumber: number;
  letter: string;
  title: string;
  shortTitle: string;
  durationSeconds: number;
  startSecond: number;
  endSecond: number;
  summary: string;
  clinicalThreshold: string;
  instructions: string[];
  animationCue: string;
  voiceScript: {
    intro: string;
    guidance: string;
    warning30s: string;
    warning10s: string;
    complete: string;
  };
}

export const TOTAL_SESSION_SECONDS = 900; // Exactly 15 minutes

export const EMOTIVE_STAGES: EmotiveStage[] = [
  {
    id: 'early-detection',
    stageNumber: 1,
    letter: 'E',
    title: 'Early Detection & Trigger Assessment',
    shortTitle: 'Early Detection',
    durationSeconds: 90,
    startSecond: 0,
    endSecond: 90,
    summary:
      'Use a calibrated blood-collection drape immediately after vaginal birth to measure cumulative blood loss objectively and identify postpartum haemorrhage triggers without delay.',
    clinicalThreshold:
      'Trigger the MOTIVE bundle at 500 mL or more blood loss, or 300 mL or more with abnormal clinical observations, or based on clinical judgment.',
    instructions: [
      'Confirm calibrated blood-collection drape is positioned cleanly beneath the woman immediately following birth.',
      'Read cumulative blood loss on the calibrated scale alongside heart rate, blood pressure, and uterine tone.',
      'Activate the E-MOTIVE first-response alert immediately if blood loss reaches 500 mL, or 300 mL with abnormal vitals, or per clinical judgment.',
      'Call for team assistance and prepare all MOTIVE treatment supplies for simultaneous delivery.',
    ],
    animationCue:
      'Monitoring calibrated drape level and maternal vital signs to trigger immediate intervention.',
    voiceScript: {
      intro:
        'Stage 1 of 7: Early Detection and Trigger Assessment. Duration: one minute and thirty seconds.',
      guidance:
        'Check the calibrated blood-collection drape and assess vital signs. Trigger the first-response bundle immediately if cumulative blood loss reaches 500 millilitres, or 300 millilitres with abnormal vital signs, or according to clinical judgment. Call for assistance now.',
      warning30s: 'Thirty seconds remaining in Stage 1. Confirm team readiness for uterine massage.',
      warning10s: 'Ten seconds remaining. Preparing to move to Stage 2: Uterine Massage.',
      complete: 'Stage 1 complete. Moving now to Stage 2: Massage of the Uterus.',
    },
  },
  {
    id: 'massage',
    stageNumber: 2,
    letter: 'M',
    title: 'Massage of the Uterus',
    shortTitle: 'Uterine Massage',
    durationSeconds: 120,
    startSecond: 90,
    endSecond: 210,
    summary:
      'Perform immediate external or bimanual uterine massage to stimulate strong uterine contractions, restore tone, and expel clots while initiating concurrent medication.',
    clinicalThreshold:
      'Maintain continuous firm uterine massage until the uterus is well contracted, or for at least 1 minute continuously.',
    instructions: [
      'Place one hand gently above the pubic symphysis to support the lower uterine segment while cupping the fundus with the other hand.',
      'Massage the uterine fundus firmly in a smooth circular motion to stimulate contraction.',
      'Continue massaging until the uterus becomes firm and well-contracted, for at least one full minute.',
      'Re-check uterine tone regularly as subsequent bundle steps proceed simultaneously.',
    ],
    animationCue:
      'Rhythmic circular fundal massage restoring firm uterine tone and contraction.',
    voiceScript: {
      intro: 'Stage 2 of 7: Massage of the Uterus. Duration: two minutes.',
      guidance:
        'Perform immediate, firm external uterine massage using smooth circular movements over the fundus while supporting the lower segment. Continue until the uterus feels firm and well-contracted, for at least one full minute.',
      warning30s: 'Thirty seconds remaining in Uterine Massage. Prepare first-line oxytocic medication.',
      warning10s: 'Ten seconds remaining. Moving next to Stage 3: Oxytocic Drugs.',
      complete: 'Stage 2 complete. Moving now to Stage 3: Oxytocic Drugs.',
    },
  },
  {
    id: 'oxytocic',
    stageNumber: 3,
    letter: 'O',
    title: 'Oxytocic Drugs',
    shortTitle: 'Oxytocic Drugs',
    durationSeconds: 120,
    startSecond: 210,
    endSecond: 330,
    summary:
      'Administer first-line uterotonic therapy promptly to sustain uterine contraction and significantly reduce ongoing atonic bleeding.',
    clinicalThreshold:
      'First-line Oxytocin 10 IU intravenous (or intramuscular if IV access is pending), followed by maintenance oxytocin infusion per protocol.',
    instructions: [
      'Verify drug identity, concentration, expiration, and absence of contraindications before administration.',
      'Administer Oxytocin 10 IU intravenously (or intramuscularly if IV access is still being established).',
      'Initiate a continuous intravenous oxytocin maintenance infusion in isotonic crystalloid as directed by clinical protocol.',
      'Document exact time and dose administered and observe uterine tone response.',
    ],
    animationCue:
      'Delivering first-line Oxytocin bolus and initiating continuous uterotonic infusion.',
    voiceScript: {
      intro: 'Stage 3 of 7: Oxytocic Drugs. Duration: two minutes.',
      guidance:
        'Administer first-line uterotonic therapy promptly. Give 10 international units of Oxytocin intravenously, or intramuscularly if venous access is pending, followed by a continuous maintenance infusion. Record the dose and exact time.',
      warning30s: 'Thirty seconds remaining in Stage 3. Prepare Tranexamic Acid for the next step.',
      warning10s: 'Ten seconds remaining. Preparing to move to Stage 4: Tranexamic Acid.',
      complete: 'Stage 3 complete. Moving now to Stage 4: Tranexamic Acid.',
    },
  },
  {
    id: 'tranexamic-acid',
    stageNumber: 4,
    letter: 'T',
    title: 'Tranexamic Acid (TXA)',
    shortTitle: 'Tranexamic Acid',
    durationSeconds: 120,
    startSecond: 330,
    endSecond: 450,
    summary:
      'Give intravenous Tranexamic Acid early to stabilize fibrin clots and reduce bleeding mortality regardless of whether haemorrhage is uterine or traumatic.',
    clinicalThreshold:
      '1 gram Tranexamic Acid given intravenously slowly over 10 minutes, as early as possible within 3 hours of birth.',
    instructions: [
      'Draw up 1 gram (10 mL of 100 mg/mL solution) of Tranexamic Acid and verify clear labelling.',
      'Administer slowly intravenously over 10 minutes (at approximately 1 mL per minute) — do not give as a rapid bolus.',
      'Ensure TXA is administered regardless of suspected cause of bleeding, ideally within 3 hours of birth.',
      'Monitor infusion line patency and note administration start time.',
    ],
    animationCue:
      'Slow 10-minute IV Tranexamic Acid administration stabilizing forming blood clots.',
    voiceScript: {
      intro: 'Stage 4 of 7: Tranexamic Acid. Duration: two minutes.',
      guidance:
        'Administer 1 gram of Tranexamic Acid intravenously, given slowly over 10 minutes. Early administration stabilizes blood clots regardless of whether bleeding is uterine or traumatic. Confirm infusion rate and record the start time.',
      warning30s: 'Thirty seconds remaining in Stage 4. Prepare intravenous resuscitation fluids.',
      warning10s: 'Ten seconds remaining. Moving next to Stage 5: Intravenous Fluids.',
      complete: 'Stage 4 complete. Moving now to Stage 5: Intravenous Fluids.',
    },
  },
  {
    id: 'iv-fluids',
    stageNumber: 5,
    letter: 'IV',
    title: 'Intravenous Fluids & Access',
    shortTitle: 'IV Fluids',
    durationSeconds: 120,
    startSecond: 450,
    endSecond: 570,
    summary:
      'Establish reliable large-bore intravenous access and infuse isotonic crystalloids to maintain circulating blood volume and vital organ perfusion.',
    clinicalThreshold:
      'Infuse isotonic crystalloid (Ringer’s Lactate or Normal Saline) if clinically indicated; establish a second large-bore IV line.',
    instructions: [
      'Confirm patency of existing intravenous line and establish a second large-bore IV cannula if indicated.',
      'Start isotonic crystalloid infusion (Ringer’s Lactate or 0.9% Normal Saline) titrated to clinical hemodynamic status.',
      'Reassess blood pressure, pulse rate, respiratory rate, and capillary refill continuously.',
      'Take blood samples for type, crossmatch, haemoglobin, and coagulation panel if not yet collected.',
    ],
    animationCue:
      'Dual-line isotonic crystalloid infusion supporting maternal blood pressure and perfusion.',
    voiceScript: {
      intro: 'Stage 5 of 7: Intravenous Fluids and Access. Duration: two minutes.',
      guidance:
        'Ensure secure large-bore intravenous access, establishing a second line where needed. Infuse isotonic crystalloid fluids such as Ringer’s Lactate or Normal Saline as clinically indicated, and reassess maternal heart rate and blood pressure.',
      warning30s: 'Thirty seconds remaining in Stage 5. Prepare for systematic physical examination.',
      warning10s: 'Ten seconds remaining. Moving next to Stage 6: Examination.',
      complete: 'Stage 5 complete. Moving now to Stage 6: Examination.',
    },
  },
  {
    id: 'examination',
    stageNumber: 6,
    letter: 'E',
    title: 'Examination (Source of Bleeding)',
    shortTitle: 'Examination',
    durationSeconds: 180,
    startSecond: 570,
    endSecond: 750,
    summary:
      'Systematically examine for all potential causes of bleeding: bladder fullness, retained clots or placental tissue, and cervical, vaginal, or perineal trauma.',
    clinicalThreshold:
      'Verify empty bladder, complete placenta and membranes, cleared uterine clots, and intact genital tract.',
    instructions: [
      'Check the urinary bladder; catheterize gently if full so the uterus can contract effectively.',
      'Evacuate any retained blood clots from the uterus or lower genital tract with sterile precautions.',
      'Inspect the delivered placenta and membranes thoroughly to verify completeness and rule out retained tissue.',
      'Examine the cervix, vagina, and perineum under good lighting for lacerations or tears requiring repair.',
    ],
    animationCue:
      'Four-point systematic check: bladder emptying, clot clearance, placenta inspection, and genital tract exam.',
    voiceScript: {
      intro: 'Stage 6 of 7: Examination of the Source of Bleeding. Duration: three minutes.',
      guidance:
        'Carry out a systematic examination. Ensure the bladder is empty, catheterizing if necessary. Clear retained blood clots, inspect the placenta and membranes for completeness, and examine the cervix, vagina, and perineum for tears or trauma.',
      warning30s: 'Thirty seconds remaining in Examination. Prepare for final 15-minute re-assessment.',
      warning10s: 'Ten seconds remaining. Moving to Stage 7: Escalation and Re-Assessment.',
      complete: 'Stage 6 complete. Moving now to Stage 7: Escalation and Re-Assessment.',
    },
  },
  {
    id: 'escalation',
    stageNumber: 7,
    letter: 'E',
    title: 'Escalation & Re-Assessment',
    shortTitle: 'Escalation',
    durationSeconds: 150,
    startSecond: 750,
    endSecond: 900,
    summary:
      'Evaluate total response to the MOTIVE bundle at the 15-minute mark. If bleeding persists or vitals remain unstable, escalate immediately to advanced care.',
    clinicalThreshold:
      'Escalate immediately if bleeding continues despite the first-response bundle or if hemodynamic instability persists.',
    instructions: [
      'Re-measure cumulative blood loss on the calibrated drape and reassess uterine firmness and maternal vital signs.',
      'If bleeding has stopped and vitals are stable, continue close post-PPH monitoring every 15 minutes.',
      'If bleeding persists, escalate immediately to second-line uterotonics, uterine balloon tamponade, or surgical intervention.',
      'Activate blood transfusion protocols or arrange urgent transfer to higher-level obstetric care without delay.',
    ],
    animationCue:
      'Final 15-minute response verification: confirm bleeding control or activate rapid escalation.',
    voiceScript: {
      intro: 'Stage 7 of 7: Escalation and Re-Assessment. Final stage. Duration: two minutes and thirty seconds.',
      guidance:
        'Reassess cumulative blood loss, uterine tone, and vital signs. If bleeding is controlled, maintain close 15-minute monitoring. If bleeding continues or the woman remains unstable, escalate immediately to second-line uterotonics, balloon tamponade, surgical care, transfusion, or urgent transfer.',
      warning30s: 'Thirty seconds remaining in the 15-minute E-Motive procedure. Perform final safety check.',
      warning10s: 'Ten seconds remaining until completion of the 15-minute E-Motive session.',
      complete: 'Your 15-minute E-Motive session is complete.',
    },
  },
];

export function getStageForElapsed(elapsedSeconds: number): {
  stage: EmotiveStage;
  stageIndex: number;
  stageElapsed: number;
  stageRemaining: number;
} {
  const clamped = Math.max(0, Math.min(TOTAL_SESSION_SECONDS - 1, Math.floor(elapsedSeconds)));
  for (let i = 0; i < EMOTIVE_STAGES.length; i++) {
    const s = EMOTIVE_STAGES[i];
    if (clamped >= s.startSecond && clamped < s.endSecond) {
      return {
        stage: s,
        stageIndex: i,
        stageElapsed: clamped - s.startSecond,
        stageRemaining: s.endSecond - clamped,
      };
    }
  }
  const last = EMOTIVE_STAGES[EMOTIVE_STAGES.length - 1];
  return {
    stage: last,
    stageIndex: EMOTIVE_STAGES.length - 1,
    stageElapsed: last.durationSeconds,
    stageRemaining: 0,
  };
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
