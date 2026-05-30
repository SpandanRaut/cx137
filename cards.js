const ALL_CARDS = [
  // Module 1 — Orientation & Homeostasis
  {m:1,q:"Define homeostasis.",a:"The maintenance of a relatively stable internal environment despite changes in the external environment."},
  {m:1,q:"What are the five components of a negative feedback loop, in order?",a:"Stimulus → Receptor/sensor → Control centre → Effector → Response."},
  {m:1,q:"What is the difference between negative and positive feedback? Give one example of each.",a:"Negative feedback reverses the change (e.g. blood pressure regulation). Positive feedback amplifies the change (e.g. childbirth/oxytocin)."},
  {m:1,q:"What are the four tissue types?",a:"Epithelial, connective, muscle, and nervous tissue."},
  {m:1,q:"Name the six levels of structural organisation, from simplest to most complex.",a:"Chemical → Cellular → Tissue → Organ → Organ system → Organism."},
  {m:1,q:"What is a circadian rhythm? Give one example.",a:"A set point that oscillates with time of day. E.g. body temperature is lowest in early morning (~36.0°C) and highest in late afternoon (~37.2°C)."},
  {m:1,q:"Name the three layers of the skin and give one function of each.",a:"Epidermis (protection, UV absorption, melanin), dermis (strength, contains vessels/nerves/glands), subcutaneous tissue/hypodermis (insulation, energy store)."},
  {m:1,q:"What are vital signs and why are they clinically useful?",a:"Vital signs are measurements of regulated variables (body temperature, blood pressure) and effector responses (heart rate, respiratory rate). Deviations from normal signal a disturbance in homeostasis."},

  // Module 2 — Musculoskeletal
  {m:2,q:"What is the difference between compact and spongy bone?",a:"Compact bone is dense, forms the shaft/outer layer, resists compression. Spongy bone is a lattice of trabeculae, found in epiphyses and flat bones, contains red bone marrow for haematopoiesis."},
  {m:2,q:"Name the three bone cell types and their roles.",a:"Osteoblasts (build/deposit bone matrix), osteoclasts (resorb/break down bone), osteocytes (mature cells embedded in matrix; mechanosensors that signal when remodelling is needed)."},
  {m:2,q:"Describe the homeostatic response when blood calcium falls.",a:"↓ Ca²⁺ → parathyroids release PTH → bones: ↑ osteoclast activity → Ca²⁺ released; kidneys: ↑ Ca²⁺ reabsorption + activate calcitriol (active vitamin D); intestines (via calcitriol): ↑ Ca²⁺ absorption from food → Ca²⁺ restored."},
  {m:2,q:"Distinguish between the axial and appendicular skeleton.",a:"Axial (80 bones): skull, vertebral column, ribs, sternum — protection and support. Appendicular (126 bones): limbs and pectoral/pelvic girdles — movement."},
  {m:2,q:"What is osteoporosis and what causes it?",a:"Reduced bone density — osteoclast activity exceeds osteoblast activity. Caused by ↓ oestrogen (e.g. post-menopause), lack of mechanical stress, low calcium intake, ageing."},
  {m:2,q:"Define agonist, antagonist and synergist muscles.",a:"Agonist = prime mover. Antagonist = muscle on the opposite side that relaxes to allow the movement. Synergist = assists the agonist for smoother, more precise movement."},
  {m:2,q:"What is sarcopenia?",a:"Age-related loss of muscle mass, strength and function. Begins ~age 30, accelerates after 60. Due to loss of fast-twitch muscle fibres. Prevented/managed with resistance exercise and adequate protein."},
  {m:2,q:"Name the structural components of a synovial joint.",a:"Joint cavity, synovial fluid (lubrication), articular cartilage (covers bone surfaces, reduces friction), joint capsule, ligaments (stabilise)."},

  // Module 3 — Cardiovascular
  {m:3,q:"Trace the path of blood through the heart from the vena cava back to the aorta.",a:"SVC/IVC → right atrium → tricuspid valve → right ventricle → pulmonary valve → pulmonary trunk → lungs → pulmonary veins → left atrium → mitral valve → left ventricle → aortic valve → aorta."},
  {m:3,q:"What does the SA node do and where is it?",a:"The pacemaker of the heart. Located in the right atrium near the SVC. Fires ~60–100 times/min, generating the impulse that triggers each heartbeat."},
  {m:3,q:"What do the P wave, QRS complex and T wave represent on an ECG?",a:"P wave = atrial depolarisation (atria contract). QRS complex = ventricular depolarisation (ventricles contract). T wave = ventricular repolarisation (ventricles relax)."},
  {m:3,q:"Write the cardiac output equation and state typical resting values.",a:"CO = SV × HR. Resting: SV ≈ 70 mL/beat, HR ≈ 72 bpm, CO ≈ 5 L/min."},
  {m:3,q:"What are the three determinants of stroke volume?",a:"Preload (ventricular filling/stretch before contraction), contractility (force of contraction at a given preload), afterload (resistance the ventricle must overcome to eject blood)."},
  {m:3,q:"Describe the baroreceptor reflex response to a sudden drop in blood pressure.",a:"↓ BP → baroreceptors in carotid sinus/aortic arch fire less → medulla ↑ sympathetic output, ↓ parasympathetic output → ↑ HR, ↑ contractility (↑ SV), arteriolar vasoconstriction (↑ peripheral resistance) → ↑ CO + ↑ resistance → BP restored."},
  {m:3,q:"What are the three main determinants of blood pressure?",a:"Cardiac output (CO = SV × HR), peripheral resistance (mainly arteriolar diameter), and blood volume."},
  {m:3,q:"What causes heart sounds S1 ('lub') and S2 ('dub')?",a:"S1 = closure of AV (mitral + tricuspid) valves at start of ventricular systole. S2 = closure of semilunar (aortic + pulmonary) valves at start of ventricular diastole."},
  {m:3,q:"What is the Frank-Starling mechanism?",a:"An intrinsic property of the heart: ↑ venous return → ↑ ventricular filling (↑ EDV) → ↑ stretch → ↑ force of contraction → ↑ SV. The heart automatically matches output to input."},
  {m:3,q:"Distinguish between systolic and diastolic blood pressure.",a:"Systolic = maximum pressure during ventricular contraction (systole). Diastolic = minimum pressure during ventricular relaxation (diastole). Normal adult: <120/80 mmHg."},

  // Module 4 — Respiratory
  {m:4,q:"Trace the pathway of air from the nose to the alveoli.",a:"Nose/mouth → pharynx → larynx → trachea → primary bronchi (L + R) → secondary/tertiary bronchi → bronchioles → terminal bronchioles → respiratory bronchioles → alveolar ducts → alveoli."},
  {m:4,q:"Why is inspiration active but quiet expiration passive?",a:"Inspiration requires diaphragm + external intercostal contraction to increase thoracic volume. Quiet expiration is driven by elastic recoil of the lungs and chest wall — no contraction needed."},
  {m:4,q:"What is FEV₁/FVC ratio and what does a low ratio indicate?",a:"Fraction of forced vital capacity exhaled in the first second. Normal ≥0.7–0.8. Low ratio = obstructive pattern (e.g. asthma, COPD) — air can enter but cannot be forced out quickly."},
  {m:4,q:"What is the role of the epiglottis?",a:"A cartilage flap that closes over the laryngeal opening during swallowing, preventing food or liquid from entering the trachea (airway protection reflex)."},
  {m:4,q:"Why do inhaled foreign objects more often lodge in the right primary bronchus?",a:"The right primary bronchus is shorter, wider and more vertically oriented than the left — it is the more direct continuation of the trachea."},
  {m:4,q:"What is the role of the pleural cavity and pleural fluid?",a:"The two pleural layers create a sealed cavity. Pleural fluid lubricates and generates surface tension that couples lung movement to thoracic wall movement — lungs follow the chest wall during breathing."},

  // Module 5 — Immunity & Blood
  {m:5,q:"Name the three lines of defence against infection.",a:"1st line: barrier defences (skin, mucous membranes). 2nd line: innate immunity (phagocytes, NK cells, fever — non-specific). 3rd line: adaptive immunity (B cells and T cells — specific, memory-forming)."},
  {m:5,q:"What is the difference between innate and adaptive immunity?",a:"Innate: non-specific, fast (hours), no memory, present from birth. Adaptive: antigen-specific, slower on first exposure (days), forms immunological memory."},
  {m:5,q:"Describe the role of B cells in the adaptive immune response.",a:"B cells recognise a specific antigen, are activated with helper T cell support, undergo clonal expansion, differentiate into plasma cells (secrete antibodies) and memory B cells."},
  {m:5,q:"What do cytotoxic T cells do?",a:"They kill virus-infected cells and cancerous cells by inducing apoptosis. They recognise antigen fragments presented on the surface of the target cell (MHC class I)."},
  {m:5,q:"Name the components of blood and their approximate proportions.",a:"Plasma (~55%): water, proteins (albumin, antibodies, clotting factors), electrolytes, nutrients, hormones, wastes. Formed elements (~45%): erythrocytes (O₂ transport), leukocytes (immunity), platelets (clotting)."},
  {m:5,q:"Why can a blood group O person only receive group O blood?",a:"Group O has no A or B antigens on RBCs but has both anti-A and anti-B antibodies in plasma. Receiving A, B or AB blood would trigger antibody-mediated agglutination of donor RBCs → transfusion reaction."},
  {m:5,q:"How do vaccines produce immunity?",a:"They expose the immune system to a harmless form of an antigen (killed pathogen, weakened pathogen, subunit, mRNA) → adaptive response generates memory B and T cells → faster, stronger response on future real exposure."},
  {m:5,q:"What is phagocytosis and which cells perform it?",a:"Engulfment and digestion of pathogens or debris. Performed by neutrophils (first responders) and macrophages (longer-lived, also present antigens to T cells). Steps: recognition → engulfment → phagosome + lysosome → digestion."},

  // Module 6 — Nervous System
  {m:6,q:"Distinguish between the CNS and PNS.",a:"CNS = brain and spinal cord (integration and processing). PNS = all nerves outside the CNS, divided into sensory (afferent, to CNS) and motor (efferent, from CNS) divisions."},
  {m:6,q:"Name the three functional parts of a neuron.",a:"Dendrites (receive signals from other neurons), cell body/soma (nucleus and organelles), axon (transmits signal away; ends at axon terminal where neurotransmitters are released at a synapse)."},
  {m:6,q:"Name the components of the somatic reflex arc in the correct order.",a:"Stimulus → Receptors → 1st order sensory neuron → Interneuron (in CNS) → Lower motor neuron → Effector (muscle)."},
  {m:6,q:"What is decussation and why does it matter clinically?",a:"The crossing of nerve fibres from one side of the body to the opposite side of the brain (or vice versa). Clinically: damage to the right motor cortex causes left-sided weakness, and vice versa."},
  {m:6,q:"Compare sympathetic and parasympathetic effects on the heart, airways and digestion.",a:"Sympathetic: ↑ HR, ↑ contractility, bronchodilation, ↓ digestion. Parasympathetic: ↓ HR, bronchoconstriction, ↑ digestive motility and secretions."},
  {m:6,q:"Describe the pupillary light reflex pathway.",a:"Light → retinal receptors → CN II (optic nerve) → midbrain → CN III (oculomotor nerve) → pupillary sphincter → both pupils constrict (direct + consensual reflex)."},
  {m:6,q:"What is the role of the medulla oblongata?",a:"Contains vital autonomic centres: cardiovascular control (HR and BP — baroreceptor reflex), respiratory rhythm. Also controls vomiting, coughing, sneezing and swallowing."},
  {m:6,q:"Distinguish grey matter from white matter.",a:"Grey matter: dense in neuron cell bodies and dendrites — where processing occurs (cerebral cortex, inner spinal cord). White matter: myelinated axon tracts — where signals travel (deeper brain, outer spinal cord)."},
  {m:6,q:"What is the function of the cerebellum?",a:"Coordinates voluntary movement, balance and posture. Does not initiate movement — it fine-tunes signals from the motor cortex to make movements smooth and precise."},
  {m:6,q:"Name three functions of the hypothalamus.",a:"Any three of: regulate body temperature, hunger and satiety, thirst, circadian rhythms (sleep-wake cycle), emotional responses, controls the pituitary gland (master of the endocrine system)."},

  // Module 7 — Endocrine
  {m:7,q:"What is the role of insulin and which cells produce it?",a:"Produced by beta (β) cells of the pancreatic islets. Released when blood glucose is high. Stimulates cells to take up glucose, promotes glycogen synthesis (liver/muscle) and fat storage → ↓ blood glucose."},
  {m:7,q:"What is the role of glucagon and which cells produce it?",a:"Produced by alpha (α) cells of the pancreatic islets. Released when blood glucose is low. Stimulates liver glycogenolysis (glycogen → glucose) and gluconeogenesis (new glucose from amino acids) → ↑ blood glucose."},
  {m:7,q:"What hormones are released by the adrenal medulla and what triggers their release?",a:"Adrenaline (epinephrine) and noradrenaline (norepinephrine). Triggered directly by sympathetic nerve stimulation during acute stress. Effects = fight-or-flight: ↑ HR, ↑ BP, bronchodilation, ↑ blood glucose."},
  {m:7,q:"What does cortisol do and what stimulates its release?",a:"Released from adrenal cortex in response to ACTH (from anterior pituitary). Effects: ↑ blood glucose (gluconeogenesis), breaks down fat/protein for energy, suppresses immune and inflammatory responses. Helps cope with sustained stress."},
  {m:7,q:"Describe the hypothalamus–pituitary–thyroid axis and its negative feedback.",a:"Hypothalamus releases TRH → anterior pituitary releases TSH → thyroid releases T3/T4. High T3/T4 feeds back to inhibit TRH and TSH release (negative feedback), maintaining hormone levels in range."},
  {m:7,q:"What is the difference between the anterior and posterior pituitary?",a:"Posterior pituitary is neural tissue (extension of hypothalamic axons) — releases ADH and oxytocin. Anterior pituitary is glandular tissue controlled by hypothalamic hormones via portal blood — releases TSH, ACTH, FSH, LH, GH, prolactin."},
  {m:7,q:"What is the role of aldosterone?",a:"A mineralocorticoid from the adrenal cortex. Acts on kidney tubules to ↑ Na⁺ reabsorption and ↑ K⁺ excretion → water follows Na⁺ → ↑ blood volume and BP. Released in response to angiotensin II (RAAS)."},
  {m:7,q:"Compare acute and chronic stress responses.",a:"Acute (seconds–minutes): adrenal medulla releases adrenaline → fast fight-or-flight. Chronic (weeks–months): adrenal cortex releases cortisol → ↑ blood glucose, immune suppression, muscle wasting, ↑ BP. Adaptive short-term, harmful long-term."},

  // Module 8 — Digestive
  {m:8,q:"Name the organs of the GI tract in order.",a:"Mouth → pharynx → oesophagus → stomach → small intestine (duodenum, jejunum, ileum) → large intestine (caecum, ascending, transverse, descending, sigmoid colon) → rectum → anus."},
  {m:8,q:"What are the five functions of the digestive system?",a:"Ingestion, motility (peristalsis/segmentation), mechanical digestion, chemical digestion (enzyme breakdown), absorption, and elimination of waste."},
  {m:8,q:"What is the role of bile? Where is it produced and stored?",a:"Bile emulsifies fats — disperses large fat droplets into smaller ones, increasing surface area for pancreatic lipase. Produced by the liver; stored and concentrated in the gallbladder; released into the duodenum after a fatty meal."},
  {m:8,q:"Where does most digestion and absorption occur and why?",a:"The small intestine. Structural adaptations — circular folds, villi and microvilli (brush border) — create ~200 m² of surface area. Bile and pancreatic enzymes complete chemical digestion; nutrients absorbed into blood and lymph."},
  {m:8,q:"What are the three causes of jaundice?",a:"Pre-hepatic: excess RBC breakdown (too much bilirubin for liver). Hepatic: liver disease (hepatitis, cirrhosis — liver can't process bilirubin). Post-hepatic: bile duct obstruction (e.g. gallstone — bilirubin can't be excreted)."},
  {m:8,q:"Compare the two anal sphincters.",a:"Internal anal sphincter: smooth muscle, involuntary (autonomic NS). External anal sphincter: skeletal muscle, voluntary (somatic NS) — allows conscious control of defecation."},
  {m:8,q:"What is the function of the large intestine?",a:"Reabsorption of water and electrolytes from indigestible material, compacting it into faeces. Houses gut microbiota (produce vitamin K, some B vitamins). Stores faeces in the rectum until defecation."},
  {m:8,q:"Name the four accessory digestive organs and their key secretions.",a:"Salivary glands (saliva: amylase, mucus, lysozyme), liver (bile), gallbladder (stores/concentrates bile), exocrine pancreas (pancreatic juice: lipase, amylase, proteases, bicarbonate to neutralise stomach acid)."},

  // Module 9 — Genitourinary
  {m:9,q:"Name the three processes of urine formation and where each occurs.",a:"1. Glomerular filtration — glomerulus into Bowman's capsule (blood pressure forces water + small solutes out). 2. Tubular reabsorption — PCT, loop of Henle, DCT, collecting duct (returns useful substances to blood). 3. Tubular secretion — PCT, DCT (adds extra waste from blood into tubule)."},
  {m:9,q:"What is the nephron?",a:"The functional unit of the kidney (~1 million per kidney). Parts in order: renal corpuscle (glomerulus + Bowman's capsule) → proximal convoluted tubule (PCT) → loop of Henle → distal convoluted tubule (DCT) → collecting duct."},
  {m:9,q:"What does the presence of glucose in urine suggest?",a:"Blood glucose is too high for the tubules to fully reabsorb it (renal threshold exceeded). Typically indicates uncontrolled diabetes mellitus — insulin deficiency or resistance causes persistent hyperglycaemia."},
  {m:9,q:"Describe the RAAS response to a fall in blood pressure.",a:"↓ BP → kidneys release renin → converts angiotensinogen to angiotensin I → ACE (lungs) converts to angiotensin II → (1) direct vasoconstriction ↑ resistance, (2) aldosterone released → ↑ Na⁺ reabsorption → ↑ blood volume, (3) ADH released → ↑ water reabsorption → ↑ blood volume. Net: ↑ BP."},
  {m:9,q:"Compare the internal and external urethral sphincters.",a:"Internal: smooth muscle, involuntary (ANS — opens reflexively when bladder is full). External: skeletal muscle, voluntary (somatic NS) — allows conscious delay of urination."},
  {m:9,q:"What are the seven key functions of the kidneys?",a:"Filter blood (remove metabolic wastes), regulate water balance, regulate electrolytes (Na⁺, K⁺, Ca²⁺), regulate blood pH, regulate blood pressure (RAAS), produce erythropoietin (↑ RBC production), activate vitamin D (calcitriol)."},
  {m:9,q:"How does ADH affect the kidneys?",a:"ADH (from posterior pituitary) acts on collecting duct cells to ↑ water reabsorption → urine becomes more concentrated, blood volume and BP ↑. Released when blood is dehydrated or blood osmolarity is too high."},
  {m:9,q:"What is the significance of ~99% of glomerular filtrate being reabsorbed?",a:"~180 L is filtered per day at the glomerulus but only ~1–2 L becomes urine. This means the kidneys can precisely regulate what stays and what is excreted. Even small reductions in renal function rapidly affect fluid/electrolyte/waste balance."},
];

const MODULE_NAMES = {
  1: "Orientation & Homeostasis",
  2: "Musculoskeletal",
  3: "Cardiovascular",
  4: "Respiratory",
  5: "Immunity & Blood",
  6: "Nervous System",
  7: "Endocrine",
  8: "Digestive",
  9: "Genitourinary",
};
