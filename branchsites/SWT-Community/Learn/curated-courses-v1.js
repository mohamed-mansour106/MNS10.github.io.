// Owner-approved external resources for Structured Courses only.
// Community submissions remain managed and moderated separately in Firestore.
(function (w) {
  'use strict';
  var youtube = 'https://www.youtube.com/';
  var parts = ['3R3JV-zzHJU', 'SnOJlzjWV7g', 'T37CIFTSMVw'].map(function (id) { return youtube + 'watch?v=' + id; });
  var entries = [
    ['surface-testing-equipment', 'Surface Testing Equipment', 'KWS eLearning', 'Well Testing', 'Beginner', 'English', '15 videos', '2h 41m', 'A dedicated look at the surface test package: flowhead, choke manifold, safety valve, test separator, ESD, tanks and manifolds.', 'PLvUaGABZSX9yEg8YKgAm0iKFKhO4amZVU', 'UH2Yj6t-duI'],
    ['kimray-level-1', 'Kimray Product & Application Training Program: Level 1', 'Kimray Inc', 'Production', 'Beginner', 'English', '11 videos', '1h', 'Short production equipment lessons on two- and three-phase separators, tank batteries, heater treaters and wellsite basics.', 'PLkkvy2djnFdcsVTo4X3sy9evvLiK24-df', 'O-qiUD9TEtQ'],
    ['iit-madras-surface-facilities', 'Surface Facilities for Oil & Gas Handling | IIT Madras', 'NPTEL-NOC IITM', 'Production', 'Intermediate', 'English', '73 lectures', '30h', 'A university course on surface facilities, including separator design and sizing, flow control and flow measurement.', 'PLyqSpQzTE6M_0fk-_V4VlAwghNyLJ6HvW', 'BTKgkJliyFU'],
    ['pdpu-well-test-analysis', '17BPE321_Well Test analysis', 'School of Petroleum Technology, PDPU', 'Well Testing', 'Intermediate', 'English', '8 unique lectures', '5h', 'University lectures on pressure drawdown, reservoir boundary distance, type curves and gas deliverability.', 'PLdmkrNdV-a2MFVa9erRyP1DW2p0JatIRF', 'B40z6C7F-OI'],
    ['kappa-saphir-pta', 'Saphir NL - Pressure Transient Analysis', 'KAPPA Engineering', 'Software & Tools', 'Advanced', 'Mostly English; some Russian tutorials', '47 available videos', '4h 38m', 'Official Saphir demonstrations on editing data, semilog analysis and reservoir models. Some videos use older versions. Hands-on practice may require a licence.', 'PLbu9K7x5BszoDz1GKZLr0Xe92kttdJ-54', 'F2Yo-u8dtXc'],
    ['beamex-pressure-calibration', 'Pressure Calibration', 'BeamexCalibration', 'Software & Tools', 'Intermediate', 'English', '21 videos', '7h 17m', 'Pressure transmitter, HART and loop calibration demonstrations for anyone working with pressure measurement or data acquisition.', 'PLJm-JUMELqlRiUjd8tuhi05TOdm8JhC8n', 'PiDEtY4dMFE'],
    ['kappa-topaze-rta', 'Topaze NL - Rate Transient Analysis', 'KAPPA Engineering', 'Software & Tools', 'Advanced', 'English', '25 available videos', '2h 25m', 'Official demos using rate and pressure history, boundary models and gauge datum correction. Software access is separate.', 'PLbu9K7x5Bszq_shNCizWTmsb9h8NwqyHG', '5Uy4lLT45oc'],
    ['gintel-well-test-analysis', 'Well Test Analysis', 'GINTEL Software', 'Well Testing', 'Intermediate', 'English', '7 videos', '49m', 'Short demonstrations of gas, slug and interference tests, Horner plots and wellbore phase redistribution.', 'PLcVMathudTaIHpjJBLQCu2QW7uaYKgfcD', 'kSi3-i8zk8g'],
    ['spe-egypt-well-test-design', 'Well Test Analysis and Design Course', 'SPE Egypt', 'Well Testing', 'Intermediate', 'Arabic with English technical terms', '3 sessions', '5h 30m', 'Dr. Mahmoud Tantawy teaches radial flow, log-log type curves and well-test design in three sessions.', null, '3R3JV-zzHJU'],
    ['elsayed-amer-well-testing-operations', 'Well Testing Operations', 'PETROEDUE TUBE - Elsayed Amer', 'Well Testing', 'Intermediate', 'Arabic with English technical terms', '7 videos', '5h', 'Field-oriented lectures on well testing operations and equipment, well clean-up and reservoir productivity.', 'PLUA4zbjjHzsalDXaKNGKKezk5z_UbUXBl', 'dZLaMCT0xq8']
  ].map(function (r) {
    var playlist = r[9];
    return Object.freeze({
      id: 'external-' + r[0], title: r[1], source: r[2], category: r[3], level: r[4], language: r[5],
      count: r[6], duration: r[7], description: r[8],
      link: playlist ? youtube + 'playlist?list=' + playlist : parts[0],
      video: youtube + 'watch?v=' + r[10] + (playlist ? '&list=' + playlist : ''),
      cover: 'https://i.ytimg.com/vi/' + r[10] + '/hqdefault.jpg',
      parts: playlist ? null : Object.freeze(parts)
    });
  });
  w.StructuredCourseResources = Object.freeze(entries);
})(window);
