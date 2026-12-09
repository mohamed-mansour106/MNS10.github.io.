/* calcEngine.js — pure functions copied from SWT-Community/WTAcademy/Equations calculators.
   NEVER edit the Equations pages from here; this file is the standalone copy.
   Each function names its source page. Verification status tracked in fieldnotesCalc.report(). */
(function () {
    'use strict';

    // Source: Gas_Flow_Rate_Estimation.html (g-choke, g-press, g-temp, g-grav -> g-rate)
    // coeff = (choke/64)^2.0871 * 26.616 * 18 ; rate = coeff * P / sqrt((T+459.67)*SG)
    function gasRateFromChoke(choke, p_up, temp_f, gravity) {
        choke = Number(choke); p_up = Number(p_up); temp_f = Number(temp_f); gravity = Number(gravity);
        if (!(choke > 0) || !(p_up > 0) || !(gravity > 0)) return null;
        const coefficient = Math.pow((choke / 64), 2.0871) * 26.616 * 18;
        const rate = (coefficient * p_up) / Math.sqrt((temp_f + 459.67) * gravity);
        return { coefficient: coefficient, gasRate: rate };
    }

    // Source: Choke_Flow_Rate_Estimation.html (Gilbert branch)
    // oilRate = P * C^1.89 / (435 * (GOR/1000)^0.546)
    function gilbertOilRate(P, C, GOR) {
        P = Number(P); C = Number(C); GOR = Number(GOR);
        if (!(P > 0) || !(C > 0) || !(GOR > 0)) return null;
        return (P * Math.pow(C, 1.89)) / (435 * Math.pow((GOR / 1000), 0.546));
    }

    // Derived: solve Gilbert for oil rate when GOR = gasRate/oilRate (closed form).
    // q = K * (1000*q/G)^0.546 with K = P*C^1.89/435  ->  q = (K * 1000^0.546 / G^0.546)^(1/0.454)
    function oilRateFromChokeAndGas(P, C, gasRate) {
        P = Number(P); C = Number(C); gasRate = Number(gasRate);
        if (!(P > 0) || !(C > 0) || !(gasRate > 0)) return null;
        const K = (P * Math.pow(C, 1.89)) / 435;
        return Math.pow(K * Math.pow(1000, 0.546) / Math.pow(gasRate, 0.546), 1 / 0.454);
    }

    // Source: API_Gravity_Correction.html (api-obs, temp-obs -> api60, sg60, rhom60)
    function apiCorrection(apiObs, tempObs) {
        apiObs = Number(apiObs); tempObs = Number(tempObs);
        if (!isFinite(apiObs) || !isFinite(tempObs)) return null;
        const sgObs = 141.5 / (131.5 + apiObs);
        const deltaT = tempObs - 60;
        const vcf = Math.exp(-0.000413 * deltaT * (1 + 0.8 * 0.000413 * deltaT));
        const sg60 = sgObs / vcf;
        const api60 = (141.5 / sg60) - 131.5;
        return { api60: api60, sg60: sg60, rho60: sg60 * 1000 };
    }

    // Source: Beta_Ratio_Calculator.html (beta-orifice, beta-pipe -> beta)
    function betaRatio(orificeIn, pipeIDIn) {
        orificeIn = Number(orificeIn); pipeIDIn = Number(pipeIDIn);
        if (!(orificeIn > 0) || !(pipeIDIn > 0)) return null;
        const beta = orificeIn / pipeIDIn;
        return { beta: beta, betaSq: beta * beta, ev: 1 / Math.sqrt(1 - Math.pow(beta, 4)) };
    }

    // Nominal pipe ID (inches) for the gas line pipe size choice (schedule 40 standard).
    const PIPE_ID = { '2': 2.067, '3': 3.068, '4': 4.026, '6': 6.065, '8': 7.981, '10': 10.020, '12': 11.938 };

    // Source: Estimate_of_Shrinkage_Factor.html (sh-sep-p, sh-sep-t, sh-gas-sg, sh-oil-api, sh-obs-t -> 1/C19)
    function shrinkageFactor(sepP, sepT, gasSG, oilAPI, obsT) {
        sepP = Number(sepP); sepT = Number(sepT); gasSG = Number(gasSG); oilAPI = Number(oilAPI); obsT = Number(obsT);
        if (!(gasSG > 0) || !(oilAPI > 0)) return null;
        const C14 = gasSG + (0.00069 - 0.0003725 * gasSG) * (obsT - 60);
        const C15 = (141.5 / C14) - 131.5;
        const C16 = (1.797 / C14 - 1.838) * sepP;
        const C17 = C15 * (0.02 - 3.57 * 0.000001 * C16) + 0.25;
        const C18 = C16 * Math.pow((C17 / C14), 0.5) + 1.25 * sepT;
        const C19 = 0.9759 + 12 * 0.00001 * Math.pow(C18, 1.2);
        const sh = 1 / C19;
        return isFinite(sh) ? sh : null;
    }

    // Water rate from BS&W and stock-tank oil rate: gross liquid L = oil/(1-BSW), water = L*BSW
    function waterRateFromBSW(oilRate, bswPct) {
        oilRate = Number(oilRate); bswPct = Number(bswPct);
        if (!(oilRate >= 0) || !(bswPct >= 0) || !(bswPct < 100)) return null;
        const f = bswPct / 100;
        return oilRate * f / (1 - f);
    }

    // Master derivation: the 11 manual inputs -> derived reading fields.
    // inputs: {choke, whp, sealine, h2s, co2, api, apiTemp, bsw, gasSG, orifice, pipeSize}
    function derive(inputs) {
        const out = { derived: {}, status: {} };
        const i = inputs || {};
        // Gas rate (Gas_Flow_Rate_Estimation). Temperature used = API temperature (only temp input).
        const g = gasRateFromChoke(i.choke, i.whp, i.apiTemp, i.gasSG);
        if (g) {
            out.derived.gasRate = g.gasRate; // Mscf/d (page label: Gas Rate (Mscf/d))
            out.derived.chokeCoefficient = g.coefficient;
            out.status.gasRate = 'Gas_Flow_Rate_Estimation (temp = API temperature, assumed flowing temp)';
        }
        else out.status.gasRate = 'needs choke, WHP, gas SG';
        // Oil rate: Gilbert solved against the derived gas rate (GOR = gas/oil).
        if (g) {
            const qo = oilRateFromChokeAndGas(i.whp, i.choke, g.gasRate * 1000); // Gilbert GOR is scf/stb, gas rate is Mscf/d
            if (qo) { out.derived.oilRate = qo; out.status.oilRate = 'Gilbert (Choke_Flow_Rate_Estimation) solved with GOR = gas/oil - VERIFY vs Excel'; }
        } else out.status.oilRate = 'needs gas rate first';
        // Water rate from BS&W
        if (out.derived.oilRate != null && i.bsw != null && i.bsw !== '') {
            const qw = waterRateFromBSW(out.derived.oilRate, i.bsw);
            if (qw != null) { out.derived.waterRate = qw; out.status.waterRate = 'BS&W fraction of gross liquid'; }
        } else out.status.waterRate = 'needs oil rate and BS&W';
        // Corrected API @60F
        const api = apiCorrection(i.api, i.apiTemp);
        if (api) { out.derived.api60 = api.api60; out.derived.sg60 = api.sg60; out.status.api60 = 'API_Gravity_Correction'; }
        else out.status.api60 = 'needs API gravity and API temperature';
        // Beta ratio (orifice vs pipe ID, schedule 40)
        const pid = PIPE_ID[String(i.pipeSize)];
        if (pid && i.orifice) {
            const b = betaRatio(i.orifice, pid);
            if (b) { out.derived.beta = b.beta; out.derived.pipeID = pid; out.status.beta = 'Beta_Ratio_Calculator (pipe ID = sch 40 nominal)'; }
        } else out.status.beta = 'needs orifice plate size and pipe size (3 or 6 in)';
        // Shrinkage factor: separator P assumed = sealine pressure, separator T assumed = API temperature.
        if (i.sealine && i.gasSG && i.api && i.apiTemp) {
            const sh = shrinkageFactor(i.sealine, i.apiTemp, i.gasSG, i.api, i.apiTemp);
            if (sh != null) { out.derived.shrinkage = sh; out.status.shrinkage = 'Estimate_of_Shrinkage_Factor (sep P = sealine, sep T = API temp - assumed)'; }
        } else out.status.shrinkage = 'needs sealine pressure, gas SG, API, API temp';
        return out;
    }

    window.fieldnotesCalc = {
        gasRateFromChoke: gasRateFromChoke,
        gilbertOilRate: gilbertOilRate,
        oilRateFromChokeAndGas: oilRateFromChokeAndGas,
        apiCorrection: apiCorrection,
        betaRatio: betaRatio,
        shrinkageFactor: shrinkageFactor,
        waterRateFromBSW: waterRateFromBSW,
        PIPE_ID: PIPE_ID,
        derive: derive
    };
})();
