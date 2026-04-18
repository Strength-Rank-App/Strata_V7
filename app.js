(() => {
const DB_NAME='strata-v7-db', DB_VERSION=1, STORE='appState', APP_KEY='main', PREF_KEY='strata-v7-prefs';
const TODAY=()=>new Date().toLocaleDateString('en-CA');
const WEEKS_MS=1000*60*60*24*56;
const qs=s=>document.querySelector(s), qsa=s=>[...document.querySelectorAll(s)];
const regionConfig={chest:{label:'Chest'}, shoulders:{label:'Shoulders'}, arms:{label:'Arms'}, core:{label:'Core'}, quads:{label:'Quads'}, calves:{label:'Calves'}, 'back-width':{label:'Back Width'}, 'back-thickness':{label:'Back Thickness'}, glutes:{label:'Glutes'}, hamstrings:{label:'Hamstrings'}};
const regionSvgMap={chest:['m-chest'], shoulders:['m-shoulders-front','m-shoulders-back'], arms:['m-arms-front','m-arms-back'], core:['m-core'], quads:['m-quads'], calves:['m-calves-front','m-calves-back'], 'back-width':['m-back-width'], 'back-thickness':['m-back-thickness'], glutes:['m-glutes'], hamstrings:['m-hamstrings']};
const rankThresholds=[['Bronze',0.32],['Silver',0.48],['Gold',0.64],['Platinum',0.78],['Diamond',0.90],['Mythic',1.01]];
const exercises=[{"id":"bench_press","group":"Chest","name":"Bench Press","type":"weight","eq":"Barbell","primary":{"chest":0.62,"shoulders":0.16,"arms":0.22},"anchors":["chest"],"comp":"horizontalPush"},{"id":"incline_barbell_press","group":"Chest","name":"Incline Barbell Press","type":"weight","eq":"Barbell","primary":{"chest":0.56,"shoulders":0.24,"arms":0.2},"anchors":["chest"],"comp":"horizontalPush"},{"id":"decline_barbell_press","group":"Chest","name":"Decline Barbell Press","type":"weight","eq":"Barbell","primary":{"chest":0.58,"shoulders":0.12,"arms":0.3},"anchors":["chest"],"comp":"horizontalPush"},{"id":"flat_dumbbell_press","group":"Chest","name":"Flat Dumbbell Press","type":"weight","eq":"Dumbbell","primary":{"chest":0.6,"shoulders":0.16,"arms":0.24},"anchors":["chest"],"comp":"horizontalPush"},{"id":"incline_dumbbell_press","group":"Chest","name":"Incline Dumbbell Press","type":"weight","eq":"Dumbbell","primary":{"chest":0.56,"shoulders":0.24,"arms":0.2},"anchors":["chest"],"comp":"horizontalPush"},{"id":"machine_chest_press","group":"Chest","name":"Machine Chest Press","type":"weight","eq":"Machine","primary":{"chest":0.64,"shoulders":0.14,"arms":0.22},"anchors":[],"comp":"horizontalPush"},{"id":"smith_machine_bench","group":"Chest","name":"Smith Machine Bench","type":"weight","eq":"Machine","primary":{"chest":0.6,"shoulders":0.15,"arms":0.25},"anchors":[],"comp":"horizontalPush"},{"id":"pec_deck","group":"Chest","name":"Pec Deck","type":"weight","eq":"Machine","primary":{"chest":0.88,"shoulders":0.06,"arms":0.06},"anchors":[],"comp":"isolation"},{"id":"cable_fly","group":"Chest","name":"Cable Fly","type":"weight","eq":"Cable","primary":{"chest":0.82,"shoulders":0.1,"arms":0.08},"anchors":[],"comp":"isolation"},{"id":"low_to_high_cable_fly","group":"Chest","name":"Low to High Cable Fly","type":"weight","eq":"Cable","primary":{"chest":0.84,"shoulders":0.1,"arms":0.06},"anchors":[],"comp":"isolation"},{"id":"push_up","group":"Chest","name":"Push-Up","type":"bodyweight","eq":"Bodyweight","primary":{"chest":0.56,"shoulders":0.18,"arms":0.26},"anchors":[],"comp":"bodyPush"},{"id":"weighted_push_up","group":"Chest","name":"Weighted Push-Up","type":"bodyweightPlus","eq":"Bodyweight","primary":{"chest":0.58,"shoulders":0.16,"arms":0.26},"anchors":[],"comp":"bodyPush"},{"id":"dip","group":"Chest","name":"Dip","type":"bodyweight","eq":"Bodyweight","primary":{"chest":0.34,"shoulders":0.12,"arms":0.54},"anchors":[],"comp":"bodyPush"},{"id":"weighted_dip","group":"Chest","name":"Weighted Dip","type":"bodyweightPlus","eq":"Bodyweight","primary":{"chest":0.34,"shoulders":0.12,"arms":0.54},"anchors":[],"comp":"bodyPush"},{"id":"barbell_overhead_press","group":"Shoulders","name":"Barbell Overhead Press","type":"weight","eq":"Barbell","primary":{"shoulders":0.62,"arms":0.28,"chest":0.1},"anchors":["shoulders"],"comp":"verticalPush"},{"id":"seated_db_shoulder_press","group":"Shoulders","name":"Seated DB Shoulder Press","type":"weight","eq":"Dumbbell","primary":{"shoulders":0.64,"arms":0.28,"chest":0.08},"anchors":["shoulders"],"comp":"verticalPush"},{"id":"arnold_press","group":"Shoulders","name":"Arnold Press","type":"weight","eq":"Dumbbell","primary":{"shoulders":0.66,"arms":0.24,"chest":0.1},"anchors":[],"comp":"verticalPush"},{"id":"machine_shoulder_press","group":"Shoulders","name":"Machine Shoulder Press","type":"weight","eq":"Machine","primary":{"shoulders":0.68,"arms":0.24,"chest":0.08},"anchors":[],"comp":"verticalPush"},{"id":"landmine_press","group":"Shoulders","name":"Landmine Press","type":"weight","eq":"Barbell","primary":{"shoulders":0.54,"arms":0.24,"chest":0.22},"anchors":[],"comp":"verticalPush"},{"id":"lateral_raise","group":"Shoulders","name":"Lateral Raise","type":"weight","eq":"Dumbbell","primary":{"shoulders":0.86,"arms":0.14},"anchors":[],"comp":"isolation"},{"id":"cable_lateral_raise","group":"Shoulders","name":"Cable Lateral Raise","type":"weight","eq":"Cable","primary":{"shoulders":0.88,"arms":0.12},"anchors":[],"comp":"isolation"},{"id":"rear_delt_fly","group":"Shoulders","name":"Rear Delt Fly","type":"weight","eq":"Machine","primary":{"shoulders":0.54,"back-thickness":0.28,"arms":0.18},"anchors":[],"comp":"isolation"},{"id":"reverse_pec_deck","group":"Shoulders","name":"Reverse Pec Deck","type":"weight","eq":"Machine","primary":{"shoulders":0.56,"back-thickness":0.26,"arms":0.18},"anchors":[],"comp":"isolation"},{"id":"face_pull","group":"Shoulders","name":"Face Pull","type":"weight","eq":"Cable","primary":{"shoulders":0.54,"back-thickness":0.24,"arms":0.22},"anchors":[],"comp":"isolation"},{"id":"upright_row","group":"Shoulders","name":"Upright Row","type":"weight","eq":"Barbell","primary":{"shoulders":0.66,"arms":0.22,"back-thickness":0.12},"anchors":[],"comp":"isolation"},{"id":"lat_pulldown","group":"Back","name":"Lat Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.68,"arms":0.18,"back-thickness":0.14},"anchors":["back-width"],"comp":"verticalPull"},{"id":"wide_grip_pulldown","group":"Back","name":"Wide Grip Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.72,"arms":0.14,"back-thickness":0.14},"anchors":["back-width"],"comp":"verticalPull"},{"id":"neutral_grip_pulldown","group":"Back","name":"Neutral Grip Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.6,"arms":0.22,"back-thickness":0.18},"anchors":["back-width"],"comp":"verticalPull"},{"id":"single_arm_lat_pulldown","group":"Back","name":"Single Arm Lat Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.64,"arms":0.18,"back-thickness":0.18},"anchors":[],"comp":"verticalPull"},{"id":"pull_up","group":"Back","name":"Pull-Up","type":"bodyweight","eq":"Bodyweight","primary":{"back-width":0.66,"arms":0.16,"back-thickness":0.18},"anchors":["back-width"],"comp":"verticalPull"},{"id":"weighted_pull_up","group":"Back","name":"Weighted Pull-Up","type":"bodyweightPlus","eq":"Bodyweight","primary":{"back-width":0.66,"arms":0.16,"back-thickness":0.18},"anchors":["back-width"],"comp":"verticalPull"},{"id":"chin_up","group":"Back","name":"Chin-Up","type":"bodyweight","eq":"Bodyweight","primary":{"back-width":0.56,"arms":0.28,"back-thickness":0.16},"anchors":[],"comp":"verticalPull"},{"id":"weighted_chin_up","group":"Back","name":"Weighted Chin-Up","type":"bodyweightPlus","eq":"Bodyweight","primary":{"back-width":0.56,"arms":0.28,"back-thickness":0.16},"anchors":[],"comp":"verticalPull"},{"id":"seated_cable_row","group":"Back","name":"Seated Cable Row","type":"weight","eq":"Cable","primary":{"back-thickness":0.54,"back-width":0.18,"arms":0.18,"shoulders":0.1},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"barbell_row","group":"Back","name":"Barbell Row","type":"weight","eq":"Barbell","primary":{"back-thickness":0.58,"back-width":0.2,"arms":0.14,"shoulders":0.08},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"pendlay_row","group":"Back","name":"Pendlay Row","type":"weight","eq":"Barbell","primary":{"back-thickness":0.6,"back-width":0.18,"arms":0.14,"shoulders":0.08},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"t_bar_row","group":"Back","name":"T-Bar Row","type":"weight","eq":"Barbell","primary":{"back-thickness":0.6,"back-width":0.18,"arms":0.14,"shoulders":0.08},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"chest_supported_row","group":"Back","name":"Chest Supported Row","type":"weight","eq":"Machine","primary":{"back-thickness":0.58,"back-width":0.2,"arms":0.16,"shoulders":0.06},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"single_arm_db_row","group":"Back","name":"Single Arm DB Row","type":"weight","eq":"Dumbbell","primary":{"back-thickness":0.54,"back-width":0.22,"arms":0.16,"shoulders":0.08},"anchors":[],"comp":"horizontalPull"},{"id":"machine_row","group":"Back","name":"Machine Row","type":"weight","eq":"Machine","primary":{"back-thickness":0.58,"back-width":0.18,"arms":0.16,"shoulders":0.08},"anchors":[],"comp":"horizontalPull"},{"id":"meadows_row","group":"Back","name":"Meadows Row","type":"weight","eq":"Barbell","primary":{"back-thickness":0.56,"back-width":0.22,"arms":0.14,"shoulders":0.08},"anchors":[],"comp":"horizontalPull"},{"id":"straight_arm_pulldown","group":"Back","name":"Straight Arm Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.78,"arms":0.06,"back-thickness":0.16},"anchors":[],"comp":"isolation"},{"id":"deadlift","group":"Back","name":"Deadlift","type":"weight","eq":"Barbell","primary":{"back-thickness":0.28,"glutes":0.26,"hamstrings":0.24,"core":0.12,"calves":0.1},"anchors":[],"comp":"hinge"},{"id":"rack_pull","group":"Back","name":"Rack Pull","type":"weight","eq":"Barbell","primary":{"back-thickness":0.34,"glutes":0.22,"hamstrings":0.18,"core":0.14,"calves":0.12},"anchors":[],"comp":"hinge"},{"id":"tricep_pushdown","group":"Arms","name":"Tricep Pushdown","type":"weight","eq":"Cable","primary":{"arms":0.92,"shoulders":0.04,"chest":0.04},"anchors":[],"comp":"isolation"},{"id":"overhead_rope_extension","group":"Arms","name":"Overhead Rope Extension","type":"weight","eq":"Cable","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"skullcrusher","group":"Arms","name":"Skullcrusher","type":"weight","eq":"Barbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"jm_press","group":"Arms","name":"JM Press","type":"weight","eq":"Barbell","primary":{"arms":0.74,"chest":0.16,"shoulders":0.1},"anchors":[],"comp":"horizontalPush"},{"id":"close_grip_bench_press","group":"Arms","name":"Close Grip Bench Press","type":"weight","eq":"Barbell","primary":{"arms":0.48,"chest":0.34,"shoulders":0.18},"anchors":[],"comp":"horizontalPush"},{"id":"cable_curl","group":"Arms","name":"Cable Curl","type":"weight","eq":"Cable","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"db_curl","group":"Arms","name":"DB Curl","type":"weight","eq":"Dumbbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"barbell_curl","group":"Arms","name":"Barbell Curl","type":"weight","eq":"Barbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"hammer_curl","group":"Arms","name":"Hammer Curl","type":"weight","eq":"Dumbbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"preacher_curl","group":"Arms","name":"Preacher Curl","type":"weight","eq":"Machine","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"reverse_curl","group":"Arms","name":"Reverse Curl","type":"weight","eq":"Barbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"back_squat","group":"Quads","name":"Back Squat","type":"weight","eq":"Barbell","primary":{"quads":0.42,"glutes":0.24,"hamstrings":0.12,"calves":0.1,"core":0.12},"anchors":["quads"],"comp":"squat"},{"id":"front_squat","group":"Quads","name":"Front Squat","type":"weight","eq":"Barbell","primary":{"quads":0.5,"glutes":0.18,"hamstrings":0.08,"calves":0.1,"core":0.14},"anchors":["quads"],"comp":"squat"},{"id":"safety_bar_squat","group":"Quads","name":"Safety Bar Squat","type":"weight","eq":"Barbell","primary":{"quads":0.44,"glutes":0.22,"hamstrings":0.1,"calves":0.1,"core":0.14},"anchors":["quads"],"comp":"squat"},{"id":"leg_press","group":"Quads","name":"Leg Press","type":"weight","eq":"Machine","primary":{"quads":0.58,"glutes":0.18,"hamstrings":0.08,"calves":0.16},"anchors":[],"comp":"squat"},{"id":"hack_squat","group":"Quads","name":"Hack Squat","type":"weight","eq":"Machine","primary":{"quads":0.6,"glutes":0.16,"hamstrings":0.08,"calves":0.16},"anchors":[],"comp":"squat"},{"id":"goblet_squat","group":"Quads","name":"Goblet Squat","type":"weight","eq":"Dumbbell","primary":{"quads":0.56,"glutes":0.18,"core":0.1,"calves":0.16},"anchors":[],"comp":"squat"},{"id":"split_squat","group":"Quads","name":"Split Squat","type":"weight","eq":"Dumbbell","primary":{"quads":0.44,"glutes":0.26,"hamstrings":0.1,"calves":0.12,"core":0.08},"anchors":[],"comp":"squat"},{"id":"bulgarian_split_squat","group":"Quads","name":"Bulgarian Split Squat","type":"weight","eq":"Dumbbell","primary":{"quads":0.42,"glutes":0.28,"hamstrings":0.1,"calves":0.1,"core":0.1},"anchors":[],"comp":"squat"},{"id":"walking_lunge","group":"Quads","name":"Walking Lunge","type":"weight","eq":"Dumbbell","primary":{"quads":0.36,"glutes":0.28,"hamstrings":0.12,"calves":0.14,"core":0.1},"anchors":[],"comp":"squat"},{"id":"step_up","group":"Quads","name":"Step Up","type":"weight","eq":"Dumbbell","primary":{"glutes":0.32,"quads":0.3,"hamstrings":0.1,"calves":0.18,"core":0.1},"anchors":[],"comp":"squat"},{"id":"leg_extension","group":"Quads","name":"Leg Extension","type":"weight","eq":"Machine","primary":{"quads":1.0},"anchors":[],"comp":"isolation"},{"id":"sissy_squat","group":"Quads","name":"Sissy Squat","type":"bodyweight","eq":"Bodyweight","primary":{"quads":0.92,"core":0.08},"anchors":[],"comp":"isolation"},{"id":"romanian_deadlift","group":"Hamstrings / Glutes","name":"Romanian Deadlift","type":"weight","eq":"Barbell","primary":{"hamstrings":0.46,"glutes":0.3,"back-thickness":0.12,"calves":0.12},"anchors":["hamstrings","glutes"],"comp":"hinge"},{"id":"stiff_leg_deadlift","group":"Hamstrings / Glutes","name":"Stiff Leg Deadlift","type":"weight","eq":"Barbell","primary":{"hamstrings":0.5,"glutes":0.26,"back-thickness":0.12,"calves":0.12},"anchors":[],"comp":"hinge"},{"id":"good_morning","group":"Hamstrings / Glutes","name":"Good Morning","type":"weight","eq":"Barbell","primary":{"hamstrings":0.42,"glutes":0.28,"back-thickness":0.18,"core":0.12},"anchors":[],"comp":"hinge"},{"id":"hip_thrust","group":"Hamstrings / Glutes","name":"Hip Thrust","type":"weight","eq":"Barbell","primary":{"glutes":0.7,"hamstrings":0.16,"core":0.06,"quads":0.08},"anchors":["glutes"],"comp":"hinge"},{"id":"glute_bridge","group":"Hamstrings / Glutes","name":"Glute Bridge","type":"weight","eq":"Barbell","primary":{"glutes":0.72,"hamstrings":0.14,"core":0.06,"quads":0.08},"anchors":[],"comp":"hinge"},{"id":"cable_pull_through","group":"Hamstrings / Glutes","name":"Cable Pull Through","type":"weight","eq":"Cable","primary":{"glutes":0.58,"hamstrings":0.24,"core":0.1,"back-thickness":0.08},"anchors":[],"comp":"hinge"},{"id":"leg_curl","group":"Hamstrings / Glutes","name":"Leg Curl","type":"weight","eq":"Machine","primary":{"hamstrings":0.92,"glutes":0.08},"anchors":[],"comp":"isolation"},{"id":"seated_leg_curl","group":"Hamstrings / Glutes","name":"Seated Leg Curl","type":"weight","eq":"Machine","primary":{"hamstrings":0.94,"glutes":0.06},"anchors":[],"comp":"isolation"},{"id":"nordic_curl","group":"Hamstrings / Glutes","name":"Nordic Curl","type":"bodyweight","eq":"Bodyweight","primary":{"hamstrings":0.94,"glutes":0.06},"anchors":[],"comp":"isolation"},{"id":"cable_glute_kickback","group":"Hamstrings / Glutes","name":"Cable Glute Kickback","type":"weight","eq":"Cable","primary":{"glutes":0.88,"hamstrings":0.12},"anchors":[],"comp":"isolation"},{"id":"reverse_lunge","group":"Hamstrings / Glutes","name":"Reverse Lunge","type":"weight","eq":"Dumbbell","primary":{"glutes":0.34,"quads":0.3,"hamstrings":0.12,"calves":0.14,"core":0.1},"anchors":[],"comp":"squat"},{"id":"calf_raise","group":"Calves","name":"Calf Raise","type":"weight","eq":"Machine","primary":{"calves":1.0},"anchors":["calves"],"comp":"isolation"},{"id":"seated_calf_raise","group":"Calves","name":"Seated Calf Raise","type":"weight","eq":"Machine","primary":{"calves":1.0},"anchors":[],"comp":"isolation"},{"id":"single_leg_calf_raise","group":"Calves","name":"Single Leg Calf Raise","type":"bodyweight","eq":"Bodyweight","primary":{"calves":1.0},"anchors":[],"comp":"isolation"},{"id":"donkey_calf_raise","group":"Calves","name":"Donkey Calf Raise","type":"weight","eq":"Machine","primary":{"calves":1.0},"anchors":[],"comp":"isolation"},{"id":"hanging_knee_raise","group":"Core","name":"Hanging Knee Raise","type":"bodyweight","eq":"Bodyweight","primary":{"core":0.92,"arms":0.08},"anchors":["core"],"comp":"core"},{"id":"hanging_leg_raise","group":"Core","name":"Hanging Leg Raise","type":"bodyweight","eq":"Bodyweight","primary":{"core":0.94,"arms":0.06},"anchors":["core"],"comp":"core"},{"id":"plank","group":"Core","name":"Plank","type":"time","eq":"Bodyweight","primary":{"core":0.88,"shoulders":0.12},"anchors":[],"comp":"core"},{"id":"side_plank","group":"Core","name":"Side Plank","type":"time","eq":"Bodyweight","primary":{"core":1.0},"anchors":[],"comp":"core"},{"id":"dead_bug","group":"Core","name":"Dead Bug","type":"repsOnly","eq":"Bodyweight","primary":{"core":1.0},"anchors":[],"comp":"core"},{"id":"cable_crunch","group":"Core","name":"Cable Crunch","type":"weight","eq":"Cable","primary":{"core":1.0},"anchors":["core"],"comp":"core"},{"id":"ab_wheel_rollout","group":"Core","name":"Ab Wheel Rollout","type":"bodyweight","eq":"Bodyweight","primary":{"core":0.92,"shoulders":0.08},"anchors":[],"comp":"core"},{"id":"decline_sit_up","group":"Core","name":"Decline Sit-Up","type":"bodyweight","eq":"Bodyweight","primary":{"core":1.0},"anchors":[],"comp":"core"},{"id":"russian_twist","group":"Core","name":"Russian Twist","type":"repsOnly","eq":"Bodyweight","primary":{"core":1.0},"anchors":[],"comp":"core"},{"id":"pallof_press","group":"Core","name":"Pallof Press","type":"weight","eq":"Cable","primary":{"core":1.0},"anchors":[],"comp":"core"},{"id":"pause_bench_press","group":"Chest","name":"Pause Bench Press","type":"weight","eq":"Barbell","primary":{"chest":0.62,"shoulders":0.16,"arms":0.22},"anchors":["chest"],"comp":"horizontalPush"},{"id":"tempo_bench_press","group":"Chest","name":"Tempo Bench Press","type":"weight","eq":"Barbell","primary":{"chest":0.62,"shoulders":0.16,"arms":0.22},"anchors":["chest"],"comp":"horizontalPush"},{"id":"pause_barbell_overhead_press","group":"Shoulders","name":"Pause Barbell Overhead Press","type":"weight","eq":"Barbell","primary":{"shoulders":0.62,"arms":0.28,"chest":0.1},"anchors":["shoulders"],"comp":"verticalPush"},{"id":"tempo_barbell_overhead_press","group":"Shoulders","name":"Tempo Barbell Overhead Press","type":"weight","eq":"Barbell","primary":{"shoulders":0.62,"arms":0.28,"chest":0.1},"anchors":["shoulders"],"comp":"verticalPush"},{"id":"pause_lat_pulldown","group":"Back","name":"Pause Lat Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.68,"arms":0.18,"back-thickness":0.14},"anchors":["back-width"],"comp":"verticalPull"},{"id":"tempo_lat_pulldown","group":"Back","name":"Tempo Lat Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.68,"arms":0.18,"back-thickness":0.14},"anchors":["back-width"],"comp":"verticalPull"},{"id":"pause_seated_cable_row","group":"Back","name":"Pause Seated Cable Row","type":"weight","eq":"Cable","primary":{"back-thickness":0.54,"back-width":0.18,"arms":0.18,"shoulders":0.1},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"tempo_seated_cable_row","group":"Back","name":"Tempo Seated Cable Row","type":"weight","eq":"Cable","primary":{"back-thickness":0.54,"back-width":0.18,"arms":0.18,"shoulders":0.1},"anchors":["back-thickness"],"comp":"horizontalPull"},{"id":"pause_back_squat","group":"Quads","name":"Pause Back Squat","type":"weight","eq":"Barbell","primary":{"quads":0.42,"glutes":0.24,"hamstrings":0.12,"calves":0.1,"core":0.12},"anchors":["quads"],"comp":"squat"},{"id":"tempo_back_squat","group":"Quads","name":"Tempo Back Squat","type":"weight","eq":"Barbell","primary":{"quads":0.42,"glutes":0.24,"hamstrings":0.12,"calves":0.1,"core":0.12},"anchors":["quads"],"comp":"squat"},{"id":"pause_romanian_deadlift","group":"Hamstrings / Glutes","name":"Pause Romanian Deadlift","type":"weight","eq":"Barbell","primary":{"hamstrings":0.46,"glutes":0.3,"back-thickness":0.12,"calves":0.12},"anchors":["hamstrings","glutes"],"comp":"hinge"},{"id":"tempo_romanian_deadlift","group":"Hamstrings / Glutes","name":"Tempo Romanian Deadlift","type":"weight","eq":"Barbell","primary":{"hamstrings":0.46,"glutes":0.3,"back-thickness":0.12,"calves":0.12},"anchors":["hamstrings","glutes"],"comp":"hinge"},{"id":"pause_leg_press","group":"Quads","name":"Pause Leg Press","type":"weight","eq":"Machine","primary":{"quads":0.58,"glutes":0.18,"hamstrings":0.08,"calves":0.16},"anchors":[],"comp":"squat"},{"id":"tempo_leg_press","group":"Quads","name":"Tempo Leg Press","type":"weight","eq":"Machine","primary":{"quads":0.58,"glutes":0.18,"hamstrings":0.08,"calves":0.16},"anchors":[],"comp":"squat"},{"id":"pause_hip_thrust","group":"Hamstrings / Glutes","name":"Pause Hip Thrust","type":"weight","eq":"Barbell","primary":{"glutes":0.7,"hamstrings":0.16,"core":0.06,"quads":0.08},"anchors":["glutes"],"comp":"hinge"},{"id":"tempo_hip_thrust","group":"Hamstrings / Glutes","name":"Tempo Hip Thrust","type":"weight","eq":"Barbell","primary":{"glutes":0.7,"hamstrings":0.16,"core":0.06,"quads":0.08},"anchors":["glutes"],"comp":"hinge"},{"id":"pause_leg_curl","group":"Hamstrings / Glutes","name":"Pause Leg Curl","type":"weight","eq":"Machine","primary":{"hamstrings":0.92,"glutes":0.08},"anchors":[],"comp":"isolation"},{"id":"tempo_leg_curl","group":"Hamstrings / Glutes","name":"Tempo Leg Curl","type":"weight","eq":"Machine","primary":{"hamstrings":0.92,"glutes":0.08},"anchors":[],"comp":"isolation"},{"id":"pause_calf_raise","group":"Calves","name":"Pause Calf Raise","type":"weight","eq":"Machine","primary":{"calves":1.0},"anchors":["calves"],"comp":"isolation"},{"id":"tempo_calf_raise","group":"Calves","name":"Tempo Calf Raise","type":"weight","eq":"Machine","primary":{"calves":1.0},"anchors":["calves"],"comp":"isolation"},{"id":"pause_cable_crunch","group":"Core","name":"Pause Cable Crunch","type":"weight","eq":"Cable","primary":{"core":1.0},"anchors":["core"],"comp":"core"},{"id":"tempo_cable_crunch","group":"Core","name":"Tempo Cable Crunch","type":"weight","eq":"Cable","primary":{"core":1.0},"anchors":["core"],"comp":"core"},{"id":"pause_barbell_curl","group":"Arms","name":"Pause Barbell Curl","type":"weight","eq":"Barbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"tempo_barbell_curl","group":"Arms","name":"Tempo Barbell Curl","type":"weight","eq":"Barbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"pause_tricep_pushdown","group":"Arms","name":"Pause Tricep Pushdown","type":"weight","eq":"Cable","primary":{"arms":0.92,"shoulders":0.04,"chest":0.04},"anchors":[],"comp":"isolation"},{"id":"tempo_tricep_pushdown","group":"Arms","name":"Tempo Tricep Pushdown","type":"weight","eq":"Cable","primary":{"arms":0.92,"shoulders":0.04,"chest":0.04},"anchors":[],"comp":"isolation"},{"id":"close_grip_pulldown","group":"Back","name":"Close Grip Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.6,"arms":0.22,"back-thickness":0.18},"anchors":[],"comp":"verticalPull"},{"id":"underhand_pulldown","group":"Back","name":"Underhand Pulldown","type":"weight","eq":"Cable","primary":{"back-width":0.58,"arms":0.24,"back-thickness":0.18},"anchors":[],"comp":"verticalPull"},{"id":"cable_pullover","group":"Back","name":"Cable Pullover","type":"weight","eq":"Cable","primary":{"back-width":0.74,"arms":0.08,"back-thickness":0.18},"anchors":[],"comp":"isolation"},{"id":"db_front_raise","group":"Shoulders","name":"DB Front Raise","type":"weight","eq":"Dumbbell","primary":{"shoulders":0.78,"arms":0.22},"anchors":[],"comp":"isolation"},{"id":"cable_front_raise","group":"Shoulders","name":"Cable Front Raise","type":"weight","eq":"Cable","primary":{"shoulders":0.8,"arms":0.2},"anchors":[],"comp":"isolation"},{"id":"machine_fly","group":"Chest","name":"Machine Fly","type":"weight","eq":"Machine","primary":{"chest":0.88,"shoulders":0.06,"arms":0.06},"anchors":[],"comp":"isolation"},{"id":"cable_overhead_extension","group":"Arms","name":"Cable Overhead Extension","type":"weight","eq":"Cable","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"incline_db_curl","group":"Arms","name":"Incline DB Curl","type":"weight","eq":"Dumbbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"spider_curl","group":"Arms","name":"Spider Curl","type":"weight","eq":"Dumbbell","primary":{"arms":1.0},"anchors":[],"comp":"isolation"},{"id":"smith_machine_squat","group":"Quads","name":"Smith Machine Squat","type":"weight","eq":"Machine","primary":{"quads":0.46,"glutes":0.22,"hamstrings":0.1,"calves":0.1,"core":0.12},"anchors":[],"comp":"squat"},{"id":"cyclist_squat","group":"Quads","name":"Cyclist Squat","type":"weight","eq":"Dumbbell","primary":{"quads":0.68,"glutes":0.12,"core":0.1,"calves":0.1},"anchors":[],"comp":"squat"},{"id":"smith_hip_thrust","group":"Hamstrings / Glutes","name":"Smith Hip Thrust","type":"weight","eq":"Machine","primary":{"glutes":0.7,"hamstrings":0.16,"core":0.06,"quads":0.08},"anchors":[],"comp":"hinge"},{"id":"back_extension","group":"Hamstrings / Glutes","name":"Back Extension","type":"bodyweight","eq":"Bodyweight","primary":{"glutes":0.44,"hamstrings":0.3,"back-thickness":0.18,"core":0.08},"anchors":[],"comp":"hinge"},{"id":"weighted_plank","group":"Core","name":"Weighted Plank","type":"bodyweightPlus","eq":"Bodyweight","primary":{"core":0.88,"shoulders":0.12},"anchors":[],"comp":"core"},{"id":"machine_crunch","group":"Core","name":"Machine Crunch","type":"weight","eq":"Machine","primary":{"core":1.0},"anchors":[],"comp":"core"}];
const templates=[{"id":"push","name":"Upper Push","ex":["incline_dumbbell_press","machine_chest_press","cable_fly","lateral_raise","tricep_pushdown","overhead_rope_extension"]},{"id":"lower","name":"Lower + Core","ex":["leg_press","romanian_deadlift","leg_curl","calf_raise","hanging_knee_raise","plank","dead_bug"]},{"id":"pull","name":"Upper Pull","ex":["lat_pulldown","seated_cable_row","barbell_row","face_pull","db_curl","hammer_curl"]},{"id":"full","name":"Full Body","ex":["goblet_squat","bench_press","lat_pulldown","seated_db_shoulder_press","cable_crunch"]}];
const defaults={
  version:'7.0',
  createdAt:new Date().toISOString(),
  profile:{onboarded:false,age:'',unit:'kg',bodyweight:95,experience:'Beginner',equipment:'Full Gym',goal:'Strength',weeklyTarget:4,archetype:'Stats'},
  xp:{total:0,level:1,streak:0,lastActive:null,todayDate:TODAY(),todayXp:0,graceDays:2},
  tasks:{day:TODAY(),list:[],completed:{}},
  ui:{screen:'home',view:'front',selectedRegion:null},
  draft:[], savedSessions:[], logs:[], weighIns:[{date:TODAY(),weight:95}], badges:[]
};
let state=null;

function clone(v){return JSON.parse(JSON.stringify(v));}
function merge(base,incoming){if(!incoming||typeof incoming!=='object') return base; for(const k of Object.keys(incoming)){ if(Array.isArray(incoming[k])) base[k]=incoming[k]; else if(typeof incoming[k]==='object'&&incoming[k]) base[k]=merge(base[k]||{}, incoming[k]); else base[k]=incoming[k]; } return base;}
function rankFromScore(s){let out='Bronze'; for(const [r,t] of rankThresholds){ if(s>=t) out=r; } return out;}
function colorForRank(rank){return {'Bronze':'var(--bronze)','Silver':'var(--silver)','Gold':'var(--gold)','Platinum':'var(--platinum)','Diamond':'var(--diamond)','Mythic':'var(--mythic)'}[rank]||'#777';}
function prefsGet(){try{return JSON.parse(localStorage.getItem(PREF_KEY)||'{}')}catch(e){return {}}}
function prefsSet(v){localStorage.setItem(PREF_KEY, JSON.stringify(v));}
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION); req.onupgradeneeded=e=>{const db=e.target.result; if(!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE,{keyPath:'id'});}; req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);});}
async function dbGet(){const db=await openDB(); return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly'); const req=tx.objectStore(STORE).get(APP_KEY); req.onsuccess=()=>resolve(req.result?.value||null); req.onerror=()=>reject(req.error);});}
async function dbSet(value){const db=await openDB(); return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite'); tx.objectStore(STORE).put({id:APP_KEY,value}); tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error);});}

function todayResetIfNeeded(){const day=TODAY(); if(state.xp.todayDate!==day){state.xp.todayDate=day; state.xp.todayXp=0;} if(state.tasks.day!==day){state.tasks.day=day; state.tasks.completed={}; state.tasks.list=buildTasks();}}
function updateXp(amount){const day=TODAY(); if(state.xp.todayDate!==day){state.xp.todayDate=day; state.xp.todayXp=0;} state.xp.total+=amount; state.xp.todayXp+=amount; state.xp.level=Math.max(1, Math.floor(Math.sqrt(state.xp.total/90))+1); if(state.xp.lastActive!==day){const d=new Date(); d.setDate(d.getDate()-1); const y=d.toLocaleDateString('en-CA'); if(state.xp.lastActive===y) state.xp.streak+=1; else if(state.xp.lastActive&&state.xp.graceDays>0){state.xp.graceDays-=1;} else state.xp.streak=1; state.xp.lastActive=day;}}
function kg(v){return state.profile.unit==='lb'?Number(v||0)*0.45359237:Number(v||0);}
function unkg(v){return state.profile.unit==='lb'?Number(v||0)/0.45359237:Number(v||0);}
function fmtLoad(v,d=0){return `${unkg(v).toFixed(d)} ${state.profile.unit}`;}
function bodyweightKg(){return kg(state.profile.bodyweight||95);}
function exById(id){return exercises.find(e=>e.id===id);}
function repStrengthCredit(reps){reps=Number(reps||0); if(reps>=1&&reps<=8) return 1; if(reps>=9&&reps<=12) return .55; return 0;}
function repConfidence(reps){reps=Number(reps||0); if(reps>=3&&reps<=8) return 1; if(reps>=9&&reps<=12) return .82; if(reps>12) return .58; if(reps>=1&&reps<3) return .86; return .45;}
function rirConfidence(rir){if(rir===''||rir===null||rir===undefined||isNaN(Number(rir))) return .72; const r=Number(rir); if(r<=2) return 1; if(r<=4) return .88; return .72;}
function est1RM(entry, ex){const reps=Number(entry.reps||0), bw=bodyweightKg(); if(ex.type==='weight'){const load=kg(entry.load||0); return reps>0?load*(1+reps/30):load;} if(ex.type==='bodyweight'){const total=bw+kg(entry.load||0); return reps>0?total*(1+reps/35):total;} if(ex.type==='bodyweightPlus'){const total=Math.max(0,bw+kg(entry.load||0)); return reps>0?total*(1+reps/32):total;} if(ex.type==='time') return bw*.12 + reps*.55; if(ex.type==='repsOnly') return bw*.18 + reps*1.6; return 0;}
function recentLogs(){const cutoff=Date.now()-WEEKS_MS; return state.logs.filter(l=>new Date(l.createdAt).getTime()>=cutoff);}
function weekLogs(){const cutoff=Date.now()-1000*60*60*24*7; return state.logs.filter(l=>new Date(l.createdAt).getTime()>=cutoff);}

function computeScores(){
  const logs=recentLogs(), bw=bodyweightKg()||1, out={};
  Object.keys(regionConfig).forEach(r=>out[r]={capability:0,volume:0,confidence:0,score:0,rank:'Bronze',drivers:[],capTop:0,confRaw:0,volSets:0,anchors:new Set()});
  const weeklySets={}; Object.keys(regionConfig).forEach(r=>weeklySets[r]=0);
  weekLogs().forEach(log=>{const ex=exById(log.exerciseId); if(!ex) return; Object.entries(ex.primary).forEach(([region,w])=>weeklySets[region]+=Number(log.sets||1)*w);});
  logs.forEach(log=>{
    const ex=exById(log.exerciseId); if(!ex) return;
    const e1rm=est1RM(log,ex), capCredit=repStrengthCredit(log.reps), conf=repConfidence(log.reps)*rirConfidence(log.rir), normalized=e1rm/bw;
    Object.entries(ex.primary).forEach(([region,w])=>{
      const capContribution=normalized*w*capCredit;
      out[region].capTop=Math.max(out[region].capTop, capContribution);
      out[region].confRaw += conf*w;
      out[region].drivers.push({ex:ex.name,date:log.date,sets:log.sets,reps:log.reps,rir:log.rir,e1rm,cap:capContribution,conf});
      if(ex.anchors?.includes(region)) out[region].anchors.add(ex.id);
    });
  });
  for(const region of Object.keys(out)){
    const r=out[region];
    r.capability=Math.min(1, r.capTop/1.75);
    r.volSets=weeklySets[region]||0;
    r.volume=Math.min(1, r.volSets/10);
    const moveCount=new Set(r.drivers.map(d=>d.ex)).size;
    const sessionCount=r.drivers.length;
    const avgConf=sessionCount?(r.confRaw/sessionCount):0;
    const density=Math.min(1,(moveCount/2)*.5+(sessionCount/6)*.5);
    const anchorBonus=Math.min(1,r.anchors.size/1);
    r.confidence=Math.min(1, avgConf*.55 + density*.25 + anchorBonus*.20);
    r.score=Math.max(0, r.capability*.60 + r.volume*.25 + r.confidence*.15);
    r.rank=rankFromScore(r.score);
  }
  return out;
}
function overall(scores){const arr=Object.entries(scores), avg=arr.reduce((s,[,v])=>s+v.score,0)/arr.length, sorted=[...arr].sort((a,b)=>b[1].score-a[1].score), conf=arr.reduce((s,[,v])=>s+v.confidence,0)/arr.length; return {score:avg,rank:rankFromScore(avg),best:sorted[0]?.[0],weak:sorted.at(-1)?.[0],confidence:conf};}
function buildTasks(){
  const scores=computeScores(), sorted=Object.entries(scores).sort((a,b)=>a[1].score-b[1].score), weak=sorted[0]?.[0]||'chest', lowConf=Object.entries(scores).sort((a,b)=>a[1].confidence-b[1].confidence)[0]?.[0]||weak;
  const recent=recentLogs(), logsCount=state.logs.length;
  const weakEvidence=recent.filter(l=>{const ex=exById(l.exerciseId); return ex&&ex.primary[weak];}).length;
  return [
    {id:'habit',title:'Log one working set',desc:'Always unlocked. This is your consistency anchor.',xp:20,locked:false,type:'auto'},
    {id:'weak',title:`Train ${regionConfig[weak].label}`,desc:'Targets your weakest current region.',xp:30,locked:logsCount<3,lockReason:'Unlocks after at least 3 logged entries.',type:'region',region:weak},
    {id:'confidence',title:`Improve ${regionConfig[lowConf].label} confidence`,desc:'Use a stronger evidence set for the weak area.',xp:25,locked:weakEvidence<2,lockReason:'Unlocks after 2 entries that affect the weak region.',type:'region',region:lowConf}
  ];
}
function autoTaskComplete(entry){
  if(!state.tasks.completed.habit) state.tasks.completed.habit=true;
  const ex=exById(entry.exerciseId); if(!ex) return;
  state.tasks.list.forEach(task=>{if(task.locked) return; if(task.type==='region'&&!state.tasks.completed[task.id]&&ex.primary[task.region]) state.tasks.completed[task.id]=true;});
}
function prs(){const best={}, out=[], ordered=[...state.logs].sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt)); for(const log of ordered){const ex=exById(log.exerciseId); if(!ex) continue; const val=est1RM(log,ex); if((best[log.exerciseId]||0)<val){best[log.exerciseId]=val; out.push({...log, prValue:val});}} return out.reverse();}
function badgesUpdate(){const set=new Set(state.badges||[]), scores=computeScores(), ov=overall(scores); if(state.logs.length>=1) set.add('First Session'); if(state.logs.length>=20) set.add('Consistent'); if(state.xp.streak>=3) set.add('On Fire'); if(prs().length>=5) set.add('PR Hunter'); if(['Gold','Platinum','Diamond','Mythic'].includes(ov.rank)) set.add('Gold Standard'); state.badges=[...set];}

function statCard(label, value){return `<div class="stat"><div class="label">${label}</div><div class="value">${value}</div></div>`;}
function paintBody(scores){Object.keys(regionConfig).forEach(region=>{const info=scores[region], fill=colorForRank(info.rank); regionSvgMap[region].forEach(id=>{const el=document.getElementById(id); if(!el) return; el.setAttribute('fill', fill); el.classList.toggle('lowconf', info.confidence<.70); el.classList.toggle('active', state.ui.selectedRegion===region);});});}
function formatDate(s){try{return new Date(s+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})}catch{return s}}
function regionDetail(region, info){
  qs('#detailTitle').textContent = region ? `${regionConfig[region].label} detail` : 'Overall board';
  if(!region||!info){qs('#detailSub').textContent='Choose a region to inspect its score drivers.'; qs('#detailBody').innerHTML='<div class="item"><strong>V7 Premium</strong><div class="muted small mt8">This build is split into separate files, with more polish and a deeper exercise library.</div></div>'; return;}
  const top=[...info.drivers].sort((a,b)=>b.cap-a.cap).slice(0,5);
  qs('#detailSub').textContent=`Score ${info.score.toFixed(2)} • ${info.rank} • Confidence ${Math.round(info.confidence*100)}%`;
  qs('#detailBody').innerHTML=`<div class="item"><div class="row space"><strong>${regionConfig[region].label}</strong><span class="rank-tag ${info.rank}">${info.rank}</span></div><div class="muted small mt8">Capability ${Math.round(info.capability*100)}% • Volume ${Math.round(info.volume*100)}% • Confidence ${Math.round(info.confidence*100)}%</div></div><div class="divider"></div>${top.length?top.map(d=>`<div class="history-item"><div class="row space"><div><strong>${d.ex}</strong><div class="tiny">${formatDate(d.date)} • ${d.sets} sets × ${d.reps}${d.rir!==''&&d.rir!=null?` • RIR ${d.rir}`:''}</div></div><div class="tiny">${fmtLoad(d.e1rm,0)}</div></div></div>`).join(''):'<div class="empty">No evidence yet.</div>'}`;
}

function renderHome(scores){
  const ov=overall(scores);
  qs('#heroStats').innerHTML = statCard('Overall score', ov.score.toFixed(2)) + statCard('Highest region', regionConfig[ov.best]?.label||'—') + statCard('Lowest region', regionConfig[ov.weak]?.label||'—') + statCard('Confidence', `${Math.round(ov.confidence*100)}%`);
  qs('#topRank').textContent=ov.rank;
  paintBody(scores);
  const region=state.ui.selectedRegion;
  regionDetail(region, region?scores[region]:null);
  qs('#rankGrid').innerHTML=Object.entries(scores).sort((a,b)=>b[1].score-a[1].score).map(([region,info])=>`<div class="rank-card"><div class="row space"><strong>${regionConfig[region].label}</strong><span class="rank-tag ${info.rank}">${info.rank}</span></div><div class="score">${info.score.toFixed(2)}</div><div class="tiny">Capability ${Math.round(info.capability*100)}% • Volume ${Math.round(info.volume*100)}% • Confidence ${Math.round(info.confidence*100)}%</div></div>`).join('');
}

function renderLog(){
  qs('#logStats').innerHTML = statCard('Entries', state.logs.length) + statCard('Today XP', state.xp.todayXp||0) + statCard('PRs', prs().length) + statCard('Exercise library', exercises.length);
  qs('#unitInput').value=state.profile.unit;
  qs('#dateInput').value=qs('#dateInput').value||TODAY();
  qs('#draftList').innerHTML=state.draft.length?state.draft.map(d=>{const ex=exById(d.exerciseId); const unit=ex.type==='time'?'sec':(ex.type==='repsOnly'?'reps':state.profile.unit); return `<div class="session-item"><div class="row space"><div><strong>${ex.name}</strong><div class="tiny">${d.sets} sets × ${d.reps}${ex.type==='time'?' sec':' reps'}${d.load!==''?` • ${d.load} ${unit}`:''}${d.rir!==''?` • RIR ${d.rir}`:''}</div></div><button class="btn btn-danger" data-remove-draft="${d.id}">Remove</button></div></div>`;}).join(''):'<div class="empty">No draft yet.</div>';
  qs('#sessionList').innerHTML=state.savedSessions.length?state.savedSessions.map(s=>`<div class="session-item"><div class="row space"><div><strong>${s.name}</strong><div class="tiny">${formatDate(s.date)} • ${s.entries.length} exercises</div></div><div class="btn-row"><button class="btn btn-primary" data-log-session="${s.id}">Log</button><button class="btn btn-danger" data-delete-session="${s.id}">Delete</button></div></div></div>`).join(''):'<div class="empty">No saved sessions yet.</div>';
}

function renderTasks(scores){
  const tasks=state.tasks.list.slice(0,3), done=tasks.filter(t=>state.tasks.completed[t.id]).length, xpLeft=tasks.filter(t=>!t.locked&&!state.tasks.completed[t.id]).reduce((s,t)=>s+t.xp,0);
  qs('#taskStats').innerHTML = statCard('Done today', `${done} / ${tasks.length}`) + statCard('XP left', xpLeft) + statCard('Grace days', state.xp.graceDays) + statCard('Archetype', state.profile.archetype);
  qs('#taskList').innerHTML=tasks.map(t=>`<div class="task ${state.tasks.completed[t.id]?'done':''} ${t.locked?'locked':''}"><div class="row space"><div><strong>${t.title}</strong><div class="muted small">${t.desc}</div>${t.locked?`<div class="tiny mt8" style="color:var(--warn)">🔒 ${t.lockReason}</div>`:''}</div><div>${state.tasks.completed[t.id]?`<div class="tiny" style="color:var(--good)">Done</div>`:t.locked?`<div class="tiny">Locked</div>`:`<button class="btn btn-secondary" data-claim-task="${t.id}">+${t.xp} XP</button>`}</div></div></div>`).join('');
  const weak=Object.entries(scores).sort((a,b)=>a[1].score-b[1].score).slice(0,5);
  qs('#weakBars').innerHTML=weak.map(([region,info])=>`<div class="bar"><div class="tiny">${regionConfig[region].label}</div><div class="track"><div class="fill" style="width:${Math.round(info.score*100)}%;background:${colorForRank(info.rank)}"></div></div><div class="tiny">${info.rank}</div></div>`).join('');
  qs('#badgeRow').innerHTML=state.badges.length?state.badges.map(b=>`<div class="badge">🏅 ${b}</div>`).join(''):'<div class="empty">No badges yet.</div>';
}

function recommendExercises(scores){
  const sorted=Object.entries(scores).sort((a,b)=>a[1].score-b[1].score);
  const primary=sorted[0]?.[0], secondary=sorted[1]?.[0];
  const eq=(state.profile.equipment||'Full Gym');
  const list=exercises.filter(ex=>{
    if(eq==='Bodyweight' && !['bodyweight','bodyweightPlus','time','repsOnly'].includes(ex.type)) return false;
    if(eq==='Machines' && ['Barbell','Dumbbell'].includes(ex.eq)) return false;
    return ex.primary[primary] || ex.primary[secondary];
  }).sort((a,b)=>{
    const av=(a.primary[primary]||0)+(a.primary[secondary]||0);
    const bv=(b.primary[primary]||0)+(b.primary[secondary]||0);
    return bv-av;
  }).slice(0,6);
  return {primary,secondary,list};
}
function renderRecommend(scores){
  const rec=recommendExercises(scores);
  const primary=rec.primary, secondary=rec.secondary;
  qs('#recStats').innerHTML = statCard('Primary target', regionConfig[primary]?.label||'—') + statCard('Secondary target', regionConfig[secondary]?.label||'—') + statCard('Session type', state.profile.goal==='Strength'?'Heavy focus':state.profile.goal==='Size'?'Hypertrophy focus':'Balance focus') + statCard('Reason', 'Weakest current muscles');
  qs('#recList').innerHTML=rec.list.length?rec.list.map((ex,i)=>`<div class="rec-item"><div class="row space"><div><strong>${i+1}. ${ex.name}</strong><div class="tiny">${ex.group} • ${ex.eq}</div></div><span class="rank-tag ${scores[primary]?.rank||'Bronze'}">${regionConfig[primary]?.label||'Target'}</span></div><div class="muted small mt8">${state.profile.goal==='Strength'?'Try 3–5 sets of 4–8 reps on your first main movement.':'Try 3–4 sets of 8–12 reps, close to failure on the final set.'}</div></div>`).join(''):'<div class="empty">No recommendation available for your selected equipment.</div>';
  qs('#recExplain').innerHTML=`<div class="item"><strong>Primary weakness</strong><div class="muted small mt8">${regionConfig[primary]?.label||'—'} is currently your lowest muscle score.</div></div><div class="item mt10"><strong>Secondary weakness</strong><div class="muted small mt8">${regionConfig[secondary]?.label||'—'} is next, so the session tries to improve both areas.</div></div>`;
}

function comparableThresholds(compType){
  const map = {
    horizontalPush:[0.55,0.85,1.10,1.40,1.75],
    verticalPush:[0.40,0.60,0.80,1.00,1.20],
    verticalPull:[0.55,0.85,1.10,1.40,1.70],
    horizontalPull:[0.60,0.90,1.20,1.55,1.90],
    squat:[0.80,1.10,1.40,1.80,2.20],
    hinge:[0.95,1.30,1.65,2.05,2.45],
    bodyPush:[0.60,0.90,1.15,1.45,1.75],
    core:[0.18,0.26,0.34,0.44,0.56],
    isolation:[0.18,0.28,0.40,0.55,0.72]
  };
  return map[compType] || map.isolation;
}
function comparableRank(ex, ratio){
  const [a,b,c,d,e] = comparableThresholds(ex.comp);
  if(ratio < a) return 'Comp-Entry';
  if(ratio < b) return 'Comp-Novice';
  if(ratio < c) return 'Comp-Intermediate';
  if(ratio < d) return 'Comp-Advanced';
  if(ratio < e) return 'Comp-Elite';
  return 'Comp-Freak';
}
function comparableLabel(rank){return {'Comp-Entry':'Entry','Comp-Novice':'Novice','Comp-Intermediate':'Intermediate','Comp-Advanced':'Advanced','Comp-Elite':'Elite','Comp-Freak':'Freak'}[rank]||'Entry';}
function comparableData(){
  const byExercise={};
  state.logs.forEach(log=>{const ex=exById(log.exerciseId); if(!ex) return; const e1=est1RM(log,ex); if(!byExercise[ex.id] || byExercise[ex.id].e1rm < e1) byExercise[ex.id] = {exercise:ex, e1rm:e1, log};});
  const bw=bodyweightKg()||1;
  return Object.values(byExercise).map(item=>{const ratio=item.e1rm / bw; const rankClass=comparableRank(item.exercise, ratio); return {...item, ratio, rankClass, rankLabel:comparableLabel(rankClass)};});
}
function renderComparable(){
  const data = comparableData();
  const filter = qs('#compareGroupFilter').value || 'all';
  const sort = qs('#compareSort').value || 'ratio';
  let list = data.filter(d => filter === 'all' || d.exercise.group === filter);
  list.sort((a,b)=> sort === 'name' ? a.exercise.name.localeCompare(b.exercise.name) : b.ratio - a.ratio);
  const best = list[0];
  qs('#compareStats').innerHTML = statCard('PBs tracked', data.length) + statCard('Best category', best ? best.rankLabel : '—') + statCard('Top ratio', best ? `${best.ratio.toFixed(2)}×` : '—') + statCard('Bodyweight', `${state.profile.bodyweight} ${state.profile.unit}`);
  qs('#compareList').innerHTML = list.length ? list.map(d=>`<div class="pb-item"><div class="row space"><div><strong>${d.exercise.name}</strong><div class="tiny">${d.exercise.group} • ${d.exercise.eq}</div></div><span class="rank-tag ${d.rankClass}">${d.rankLabel}</span></div><div class="divider"></div><div class="row space"><div class="muted small">Estimated PB</div><strong>${fmtLoad(d.e1rm,0)}</strong></div><div class="row space mt8"><div class="muted small">Bodyweight ratio</div><strong>${d.ratio.toFixed(2)}×</strong></div><div class="row space mt8"><div class="muted small">From</div><div class="tiny">${d.log.sets} sets × ${d.log.reps}${d.log.load!=='' ? ` • ${d.log.load} ${state.profile.unit}` : ''}</div></div></div>`).join('') : '<div class="empty">No PB data yet. Log some exercises first.</div>';
}

function renderHistory(scores){
  const week=weekLogs();
  qs('#historyStats').innerHTML = statCard('Week sets', week.reduce((s,l)=>s+Number(l.sets||1),0)) + statCard('Active days', new Set(week.map(l=>l.date)).size) + statCard('Bodyweight', `${state.profile.bodyweight} ${state.profile.unit}`) + statCard('Volume focus', (Object.entries(scores).sort((a,b)=>b[1].volSets-a[1].volSets)[0]||[])[0] ? regionConfig[(Object.entries(scores).sort((a,b)=>b[1].volSets-a[1].volSets)[0]||[])[0]].label : '—');
  qs('#distBars').innerHTML=Object.entries(scores).sort((a,b)=>b[1].volSets-a[1].volSets).map(([region,info])=>`<div class="bar"><div class="tiny">${regionConfig[region].label}</div><div class="track"><div class="fill" style="width:${Math.min(100,Math.round((info.volSets/12)*100))}%;background:${colorForRank(info.rank)}"></div></div><div class="tiny">${info.volSets.toFixed(1)}</div></div>`).join('');
  const days=[]; for(let i=27;i>=0;i--){const d=new Date(); d.setDate(d.getDate()-i); days.push(d.toLocaleDateString('en-CA'));}
  const active=new Set(state.logs.map(l=>l.date));
  qs('#calendar').innerHTML=days.map(d=>`<div class="day ${active.has(d)?'active':''}" title="${d}"></div>`).join('');
  const pr=prs().slice(0,8);
  qs('#prList').innerHTML=pr.length?pr.map(p=>`<div class="history-item"><div class="row space"><div><strong>${exById(p.exerciseId).name}</strong><div class="tiny">${formatDate(p.date)}</div></div><div class="tiny">${fmtLoad(p.prValue,0)}</div></div></div>`).join(''):'<div class="empty">No PRs yet.</div>';
  qs('#historyList').innerHTML=state.logs.length?state.logs.slice(0,24).map(l=>{const ex=exById(l.exerciseId), e=est1RM(l,ex), unit=ex.type==='time'?'sec':(ex.type==='repsOnly'?'reps':state.profile.unit); return `<div class="history-item"><div class="row space"><div><strong>${ex.name}</strong><div class="tiny">${formatDate(l.date)} • ${l.sets} sets × ${l.reps}${ex.type==='time'?' sec':' reps'}${l.load!==''?` • ${l.load} ${unit}`:''}${l.rir!==''?` • RIR ${l.rir}`:''}</div></div><div class="tiny">${fmtLoad(e,0)}</div></div></div>`;}).join(''):'<div class="empty">No history yet.</div>';
}

function renderProfile(scores){
  const ov=overall(scores);
  qs('#profileStats').innerHTML = statCard('Overall rank', ov.rank) + statCard('XP total', state.xp.total) + statCard('Bodyweight', `${state.profile.bodyweight} ${state.profile.unit}`) + statCard('Goal focus', state.profile.goal);
  qs('#topLevel').textContent=state.xp.level;
  qs('#topStreak').textContent=state.xp.streak;
  qs('#topUnit').textContent=state.profile.unit;
  qs('#ageInput').value=state.profile.age||'';
  qs('#unitsSelect').value=state.profile.unit;
  qs('#bodyweightInput').value=state.profile.bodyweight;
  qs('#experienceSelect').value=state.profile.experience;
  qs('#equipSelect').value=state.profile.equipment;
  qs('#goalSelect').value=state.profile.goal;
  qs('#targetInput').value=state.profile.weeklyTarget;
  qs('#archSelect').value=state.profile.archetype;
}

function fillSelects(){
  const grouped = {};
  exercises.forEach(ex => {
    if(!grouped[ex.group]) grouped[ex.group] = [];
    grouped[ex.group].push(ex);
  });
  const groups = Object.keys(grouped).sort();
  qs('#exerciseSelect').innerHTML = groups.map(group => `<optgroup label="${group}">${grouped[group].sort((a,b)=>a.name.localeCompare(b.name)).map(ex=>`<option value="${ex.id}">${ex.name}</option>`).join('')}</optgroup>`).join('');
  qs('#templateSelect').innerHTML=templates.map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
  qs('#compareGroupFilter').innerHTML = `<option value="all">All</option>` + groups.map(g=>`<option value="${g}">${g}</option>`).join('');
  exerciseHelp();
}
function exerciseHelp(){
  const ex=exById(qs('#exerciseSelect').value); if(!ex) return;
  const parts=Object.entries(ex.primary).sort((a,b)=>b[1]-a[1]).map(([r,w])=>`${regionConfig[r].label} ${Math.round(w*100)}%`);
  qs('#exerciseHelp').textContent=`${ex.group} • ${ex.eq} • ${ex.type} • contributes to ${parts.join(' • ')}`;
}
function addDraft(){
  const exId=qs('#exerciseSelect').value, reps=qs('#repsInput').value;
  if(!exId||!reps){alert('Choose an exercise and enter reps / sec.'); return;}
  state.draft.push({id:'d-'+Math.random().toString(36).slice(2), exerciseId:exId, load:qs('#loadInput').value||'', reps:qs('#repsInput').value, sets:qs('#setsInput').value||3, rir:qs('#rirInput').value||'', date:qs('#dateInput').value||TODAY(), note:qs('#noteInput').value||'', createdAt:new Date().toISOString()});
  qs('#loadInput').value=''; qs('#repsInput').value=''; qs('#rirInput').value=''; qs('#noteInput').value='';
  saveState().then(renderAll);
}
function loadTemplate(){
  const id=qs('#templateSelect').value, t=templates.find(x=>x.id===id); if(!t) return;
  state.draft=t.ex.map(exId=>({id:'d-'+Math.random().toString(36).slice(2), exerciseId:exId, load:'', reps:'', sets:3, rir:'', date:TODAY(), note:'', createdAt:new Date().toISOString()}));
  saveState().then(renderAll);
}
function saveDraftSession(){
  if(!state.draft.length){alert('Draft is empty.'); return;}
  state.savedSessions.unshift({id:'s-'+Math.random().toString(36).slice(2), date:state.draft[0].date||TODAY(), name:templates.find(t=>t.id===qs('#templateSelect').value)?.name||'Saved Session', entries:clone(state.draft), createdAt:new Date().toISOString()});
  state.draft=[]; updateXp(16); saveState().then(renderAll);
}
function logSavedSession(id){
  const s=state.savedSessions.find(x=>x.id===id); if(!s) return;
  s.entries.forEach(e=>{const entry={...e,id:'l-'+Math.random().toString(36).slice(2), createdAt:new Date().toISOString()}; state.logs.unshift(entry); autoTaskComplete(entry);});
  updateXp(25 + Math.min(16,s.entries.length*2)); saveState().then(renderAll);
}
function saveProfile(){
  state.profile.age=qs('#ageInput').value||'';
  state.profile.unit=qs('#unitsSelect').value;
  state.profile.bodyweight=Number(qs('#bodyweightInput').value||state.profile.bodyweight||95);
  state.profile.experience=qs('#experienceSelect').value;
  state.profile.equipment=qs('#equipSelect').value;
  state.profile.goal=qs('#goalSelect').value;
  state.profile.weeklyTarget=Number(qs('#targetInput').value||4);
  state.profile.archetype=qs('#archSelect').value;
  state.profile.onboarded=true;
  const today=TODAY(); const existing=state.weighIns.find(w=>w.date===today);
  if(existing) existing.weight=state.profile.bodyweight; else state.weighIns.unshift({date:today,weight:state.profile.bodyweight});
  saveState().then(renderAll);
}
function saveOnboarding(useDefaults=false){
  if(!useDefaults){
    state.profile.age=qs('#obAge').value||'';
    state.profile.unit=qs('#obUnit').value;
    state.profile.bodyweight=Number(qs('#obBodyweight').value||95);
    state.profile.experience=qs('#obExperience').value;
    state.profile.equipment=qs('#obEquipment').value;
    state.profile.goal=qs('#obGoal').value;
    state.profile.weeklyTarget=Number(qs('#obTarget').value||4);
    state.profile.archetype=qs('#obArchetype').value;
  }
  state.profile.onboarded=true;
  state.weighIns=[{date:TODAY(),weight:state.profile.bodyweight}];
  saveState().then(()=>{qs('#onboardModal').classList.remove('show'); renderAll();});
}
function exportBackup(){
  const blob=new Blob([JSON.stringify(state,null,2)], {type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`strata-v7-backup-${TODAY()}.json`; a.click(); URL.revokeObjectURL(a.href);
}
function importBackup(file){
  const fr=new FileReader();
  fr.onload=async()=>{try{state=merge(clone(defaults), JSON.parse(fr.result)); await saveState(); renderAll(); alert('Backup imported.');}catch(e){alert('Could not import backup.');}};
  fr.readAsText(file);
}
async function resetAll(){if(!confirm('Reset all app data?')) return; state=clone(defaults); await saveState(); localStorage.removeItem('strata-started'); location.reload();}
async function claimTask(id){const t=state.tasks.list.find(x=>x.id===id); if(!t||t.locked||state.tasks.completed[id]) return; state.tasks.completed[id]=true; updateXp(t.xp); await saveState(); renderAll();}

function setScreen(screen){state.ui.screen=screen; prefsSet({screen}); qsa('.screen').forEach(s=>s.classList.remove('active')); qs('#screen-'+screen).classList.add('active'); qsa('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.screen===screen));}
function setView(v){state.ui.view=v; qsa('.seg-btn').forEach(b=>b.classList.toggle('active', b.dataset.view===v)); qs('#frontWrap').style.display=v==='front'?'':'none'; qs('#backWrap').style.display=v==='back'?'':'none';}
function startApp(){document.body.classList.remove('splash-open'); qs('#splashScreen').style.display='none'; qs('#appShell').classList.remove('hidden-before-start'); localStorage.setItem('strata-started','1');}
async function setupSplash(){
  const logo = qs('#splashLogo');
  const btn = qs('#startAppBtn');
  const hint = qs('#splashHint');
  let imageReady = false, animationReady = false;
  function tryEnable(){ if(imageReady && animationReady){ btn.disabled = false; btn.textContent = 'Start App'; hint.textContent = 'Ready.'; } }
  logo.classList.add('animate');
  if(logo.complete) imageReady = true;
  else {
    logo.addEventListener('load', ()=>{ imageReady = true; tryEnable(); }, {once:true});
    logo.addEventListener('error', ()=>{ imageReady = true; tryEnable(); }, {once:true});
  }
  setTimeout(()=>{ animationReady = true; tryEnable(); }, 1800);
  tryEnable();
  btn.addEventListener('click', ()=>{ if(!btn.disabled) startApp(); });
  if(localStorage.getItem('strata-started') === '1') startApp();
}

function bind(){
  qsa('.nav-btn').forEach(b=>b.addEventListener('click',()=>{setScreen(b.dataset.screen); saveState();}));
  qsa('.seg-btn').forEach(b=>b.addEventListener('click',()=>{setView(b.dataset.view); saveState();}));
  Object.entries(regionSvgMap).forEach(([region, ids])=>ids.forEach(id=>{const el=document.getElementById(id); if(el) el.addEventListener('click',()=>{state.ui.selectedRegion=region; renderAll(); saveState();});}));
  qs('#exerciseSelect').addEventListener('change', exerciseHelp);
  qs('#compareGroupFilter').addEventListener('change', renderAll);
  qs('#compareSort').addEventListener('change', renderAll);
  qs('#addDraftBtn').addEventListener('click', addDraft);
  qs('#loadTemplateBtn').addEventListener('click', loadTemplate);
  qs('#saveSessionBtn').addEventListener('click', saveDraftSession);
  qs('#clearDraftBtn').addEventListener('click', ()=>{state.draft=[]; saveState().then(renderAll);});
  qs('#saveProfileBtn').addEventListener('click', saveProfile);
  qs('#openOnboardBtn').addEventListener('click', ()=>qs('#onboardModal').classList.add('show'));
  qs('#exportBtn').addEventListener('click', exportBackup);
  qs('#importBtn').addEventListener('click', ()=>qs('#importFile').click());
  qs('#importFile').addEventListener('change', e=>{const f=e.target.files?.[0]; if(f) importBackup(f); e.target.value='';});
  qs('#resetBtn').addEventListener('click', resetAll);
  qs('#obSaveBtn').addEventListener('click', ()=>saveOnboarding(false));
  qs('#obSkipBtn').addEventListener('click', ()=>saveOnboarding(true));
  document.addEventListener('click', e=>{
    const rem=e.target.closest('[data-remove-draft]'); if(rem){state.draft=state.draft.filter(x=>x.id!==rem.dataset.removeDraft); saveState().then(renderAll); return;}
    const del=e.target.closest('[data-delete-session]'); if(del){state.savedSessions=state.savedSessions.filter(x=>x.id!==del.dataset.deleteSession); saveState().then(renderAll); return;}
    const log=e.target.closest('[data-log-session]'); if(log){logSavedSession(log.dataset.logSession); return;}
    const claim=e.target.closest('[data-claim-task]'); if(claim){claimTask(claim.dataset.claimTask); return;}
  });
}

function renderAll(){
  todayResetIfNeeded();
  state.tasks.list=buildTasks();
  badgesUpdate();
  const scores=computeScores();
  renderHome(scores); renderLog(); renderTasks(scores); renderRecommend(scores); renderComparable(); renderHistory(scores); renderProfile(scores);
  setScreen(state.ui.screen || prefsGet().screen || 'home');
  setView(state.ui.view || 'front');
  if(!state.profile.onboarded) qs('#onboardModal').classList.add('show');
}

async function saveState(){await dbSet(state);}
async function init(){
  const saved=await dbGet();
  state=saved?merge(clone(defaults), saved):clone(defaults);
  fillSelects();
  bind();
  await setupSplash();
  renderAll();
}
init();
})();
