// library-data.js
const ACADEMY_MODULES = [
    {
      id: 'mod-01',
      code: 'MOD-01',
      title: '01 - Emergency Shut Down (ESD) System',
      category: 'Safety & ESD',
      status: 'Available Now',
      slideCount: 16,
      duration: '45 mins',
      summary: 'Fail-safe hydraulic actuators, 6000 psi / 30 psi pneumatic loops, Hi & Lo Pilots, ESD-BB panel gauges, and mandatory POM barrier rules.',
      keywords: ['esd', 'emergency shut down', 'ssv', 'surface safety valve', 'pom', 'hi-pilot', 'lo-pilot', '6000 psi', '30 psi', 'h2s', 'flowhead', 'actuator', 'v4', 'v5', 'v7', 'v8']
    },
    {
      id: 'mod-02',
      code: 'MOD-02',
      title: '02 - Surface Wellhead & Flowhead Operations',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 10,
      duration: 'Self-paced',
      summary: 'Master, swab, flow and kill valves, the swivel and lifting parts, remote hydraulic control, and basic testing and care of the surface test tree.',
      keywords: ['flowhead', 'surface test tree', 'master valve', 'swab valve', 'kill wing', 'wellhead', 'pressure rating']
    },
    {
      id: 'mod-03',
      code: 'MOD-03',
      title: '03 - Choke Manifold & Sand Management',
      category: 'Flow Control',
      status: 'Available Now',
      slideCount: 10,
      duration: 'Self-paced',
      summary: 'How the choke manifold sets the rate, fixed and adjustable chokes, critical flow, erosion, sand handling, and safe choke changes.',
      keywords: ['choke manifold', 'bean', 'adjustable choke', 'sand filter', 'erosion probe', 'critical flow']
    },
    {
      id: 'mod-04',
      code: 'MOD-04',
      title: '04 - Heat Exchangers & Indirect Heaters',
      category: 'Separation & Heating',
      status: 'Available Now',
      slideCount: 20,
      duration: '45 mins',
      summary: 'Water bath indirect heaters, steam exchangers, CMA flameout shutdown systems, thermostatic valves, steam traps, and hydrate prevention protocols.',
      keywords: ['heat exchanger', 'heater', 'steam exchanger', 'hydrates', 'cma', 'asv', 'steam trap', 'water bath', 'fire tube', 'temperature']
    },
    {
      id: 'mod-05',
      code: 'MOD-05',
      title: '05 - Three-Phase Test Separator & Metering',
      category: 'Separation & Heating',
      status: 'Available Now',
      slideCount: 10,
      duration: 'Self-paced',
      summary: 'How the test separator splits gas, oil and water by gravity, its internals and controls, and the basics of gas and liquid measurement.',
      keywords: ['separator', 'three phase', 'orifice plate', 'daniel', 'coriolis', 'retention time', 'weir']
    },
    {
      id: 'mod-06',
      code: 'MOD-06',
      title: '06 - Gauge & Surge Tanks, Meter Factor & Shrinkage',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 20,
      duration: '50 mins',
      summary: 'Atmospheric gauge tanks, pressurized vertical surge tanks, meter factor calibration (f), shrinkage factor calculation, and Combined Meter Factor (CMF).',
      keywords: ['gauge tank', 'surge tank', 'meter factor', 'shrinkage factor', 'cmf', 'bbls', 'sight-glass', 'h2s']
    },
    {
      id: 'mod-07',
      code: 'MOD-07',
      title: '07 - PVT Sampling & Field Fluid Analysis',
      category: 'Measurement & Sampling',
      status: 'Available Now',
      slideCount: 10,
      duration: 'Self-paced',
      summary: 'Why we take fluid samples, the main sampling methods, getting stable conditions first, simple field checks such as water content and gravity, and safe handling of samples.',
      keywords: ['pvt', 'sampling', 'bsw', 'h2s', 'api gravity', 'gor', 'recombination']
    },
    {
      id: 'mod-09',
      code: 'MOD-09',
      title: '09 - Data Acquisition & Well Testing Calculations',
      category: 'Measurement & Sampling',
      status: 'Available Now',
      slideCount: 10,
      duration: 'Self-paced',
      summary: 'What gets recorded during a test, checking instruments, finding rates from readings, gas-oil ratio, a simple test sequence, drawdown and buildup, and the productivity index.',
      keywords: ['daq', 'data acquisition', 'aga-3', 'horner', 'buildup', 'drawdown', 'pi']
    },
    // library-data.js (Add Module 08)
    {
        id: 'mod-08',
        code: 'MOD-08',
        title: '08 - Surface Well Testing Valves & Operation',
        category: 'Surface Well Testing',
        status: 'Available Now',
        slideCount: 25,
        duration: '60 mins',
        summary: 'High, medium, and low pressure valves: Gate (WOM, McEvoy), Needle (Kerotest, Autoclave), Ball, Plug, Butterfly, Globe, Control, Check, and Relief valves.',
        keywords: ['valves', 'gate valve', 'needle valve', 'ball valve', 'plug valve', 'butterfly valve', 'globe valve', 'relief valve', 'wom', 'mcevoy', 'farris']
    },

    // library-data.js (Add Burners module)
    {
      id: 'mod-10',
      code: 'MOD-10',
      title: '10 - Surface Well Testing Burners & Atomization',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 10,
      duration: '75 mins',
      summary: 'Effluent atomization, propane pilot ignition, swivel joints, air/oil/water circuits, and Spitfire, Green Dragon, Mud Burner, and Evergreen (Sunflower) systems.',
      keywords: ['burners', 'atomization', 'spitfire', 'green dragon', 'sea dragon', 'mud burner', 'evergreen', 'sunflower', 'swivel joint', 'propane', 'brfi-bb']
    },
    {
      id: 'mod-11',
      code: 'MOD-11',
      title: '11 - Well Stimulation Basics',
      category: 'Reservoir & Well Performance',
      status: 'Available Now',
      slideCount: 9,
      duration: '45 mins',
      summary: 'Why wells are stimulated, matrix acidizing, hydraulic fracturing, flowback and cleanup, and how a well test shows the result.',
      keywords: ['stimulation', 'acidizing', 'fracturing', 'proppant', 'flowback', 'skin']
    },
    {
      id: 'mod-12',
      code: 'MOD-12',
      title: '12 - Reservoir Engineering Basics',
      category: 'Reservoir & Well Performance',
      status: 'Available Now',
      slideCount: 9,
      duration: '45 mins',
      summary: 'Porosity, permeability, pressure and drawdown, fluid types, and how well tests link to rock properties.',
      keywords: ['reservoir', 'porosity', 'permeability', 'drawdown', 'saturation']
    },
    {
      id: 'mod-13',
      code: 'MOD-13',
      title: '13 - Drilling Rig Components',
      category: 'Drilling',
      status: 'Available Now',
      slideCount: 9,
      duration: '45 mins',
      summary: 'Hoisting, rotating, circulating and well control systems of a drilling rig, and where well testing meets the rig.',
      keywords: ['drilling rig', 'derrick', 'mud', 'bop', 'top drive']
    },
    {
      id: 'mod-14',
      code: 'MOD-14',
      title: '14 - Refractometer: Water Salinity',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 9,
      duration: '40 mins',
      summary: 'How a hand refractometer estimates salt in water, zeroing, temperature, reading and converting percent NaCl to ppm, and common errors.',
      keywords: ['refractometer', 'salinity', 'ppm', 'nacl', 'brine', 'zeroing']
    },
    {
      id: 'mod-15',
      code: 'MOD-15',
      title: '15 - NORM Awareness for Well Testing',
      category: 'HSE',
      status: 'Available Now',
      slideCount: 9,
      duration: '45 mins',
      summary: 'What NORM is, where it collects, types of radiation, routes into the body, measuring, protective equipment, waste and cleaning.',
      keywords: ['norm', 'radiation', 'radium', 'alara', 'ppe', 'waste', 'hse']
    },
    {
      id: 'mod-16',
      code: 'MOD-16',
      title: '16 - Pressure Ratings, Flow and Safety Devices',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 11,
      duration: '55 mins',
      summary: 'Working and test pressure, pressure test steps, critical flow and its risks, PSV and PVRV, surge and gauge tanks, force, control valves and fail positions.',
      keywords: ['test pressure', 'critical flow', 'hydrates', 'erosion', 'psv', 'pvrv', 'pcv', 'fail open', 'surge tank']
    },
    {
      id: 'mod-17',
      code: 'MOD-17',
      title: '17 - Safe Jobs, Corrections and Measurement',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 17,
      duration: '75 mins',
      summary: 'JSA, API and SG correction and conversion, NACE sour service, retention time, meter factor and net oil, chart readings, choke combining and equipment order.',
      keywords: ['jsa', 'api', 'sg', 'nace', 'ssc', 'hic', 'retention time', 'meter factor', 'cmf', 'net oil', 'choke', 'equipment order']
    },
    {
      id: 'mod-18',
      code: 'MOD-18',
      title: '18 - Choke Scenarios, Standard Conditions and Emergency',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 15,
      duration: '70 mins',
      summary: 'Washed-out and plugged choke patterns, erosion and corrosion, standard conditions, KF, chloride and salt conversion, carry-over, ESDV, pressure test and emergency terms.',
      keywords: ['washed out choke', 'plugged choke', 'erosion', 'corrosion', 'vcf', 'kf', 'nacl', 'carry over', 'esdv', 'hydrotest', 'emergency']
    },
    {
      id: 'mod-19',
      code: 'MOD-19',
      title: '19 - Weakest Point, Flame Arrestors and Bean Area',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 11,
      duration: '50 mins',
      summary: 'Maximum test pressure, flame arrestor types, hot well precautions, the bean area rule, carry-under and carry-over, and finding passing between lines.',
      keywords: ['test pressure', 'flange', 'flame arrestor', 'high temperature', 'bean', 'area', 'carry under', 'passing']
    },
    {
      id: 'mod-20',
      code: 'MOD-20',
      title: '20 - Tanks, Heads, Ratios and Hazardous Areas',
      category: 'Surface Well Testing',
      status: 'Available Now',
      slideCount: 10,
      duration: '45 mins',
      summary: 'Gauge tank and surge tank, wellhead and flowhead, GOR and CGR units, and ATEX hazardous area zones.',
      keywords: ['gauge tank', 'surge tank', 'wellhead', 'flowhead', 'christmas tree', 'gor', 'cgr', 'ogr', 'atex', 'zone 0']
    },
    {
      id: 'mod-21',
      code: 'MOD-21',
      title: '21 - H2S Awareness',
      category: 'HSE',
      status: 'Available Now',
      slideCount: 10,
      duration: '45 mins',
      summary: 'What hydrogen sulfide is, where it hides, what it does to the body, detectors, SCBA, wind and escape, and common mistakes.',
      keywords: ['h2s', 'hydrogen sulfide', 'sour', 'detector', 'scba', 'windsock', 'muster point', 'ppm']
    },
    {
      id: 'mod-22',
      code: 'MOD-22',
      title: '22 - Permit-to-Work Systems',
      category: 'HSE',
      status: 'Available Now',
      slideCount: 14,
      duration: '45 mins',
      summary: 'What a permit-to-work is, what a good system needs, when to use one, the life of a permit, who does what, and lessons from real incidents.',
      keywords: ['permit to work', 'ptw', 'hse', 'isolation', 'hot work', 'handover', 'piper alpha']
    },
    {
      id: 'mod-23',
      code: 'MOD-23',
      title: '23 - Well Control Basics and Surface Safety',
      category: 'Well Control',
      status: 'Available Now',
      slideCount: 13,
      duration: '45 mins',
      summary: 'Mud pressure as the first barrier, the BOP, accumulator and choke manifold, the five well control activities, and surface hazards.',
      keywords: ['well control', 'bop', 'kick', 'mud', 'accumulator', 'choke manifold', 'blowout']
    },
    {
      id: 'mod-24',
      code: 'MOD-24',
      title: '24 - Wireline, Logging and Perforating Safety',
      category: 'Wireline & Special Services',
      status: 'Available Now',
      slideCount: 12,
      duration: '45 mins',
      summary: 'Wireline basics, hazards from the line, hands, trapped pressure and masts, well logging, perforating and how they link to well testing.',
      keywords: ['wireline', 'slickline', 'logging', 'perforating', 'special services', 'trapped pressure']
    }


  ];
  
