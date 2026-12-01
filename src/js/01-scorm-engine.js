    /**
     * ============================================================================
     * ENAC GSEA Adaptation Course — SCORM 1.2 Runtime Engine
     * © 2026 Phil PARRIS. All Rights Reserved.
     * Author & Pedagogical Architect: Phil PARRIS (Département LH / LAN)
     * Protected under the French Intellectual Property Code (Articles L.111-1 & L.121-1).
     * ============================================================================
     */
    window.__GSEA_PROGRAMME_AUTH = Object.freeze({
      author: "Phil PARRIS",
      title: "ENAC GSEA Adaptation Course",
      department: "Département LH / LAN",
      institution: "École Nationale de l'Aviation Civile (ENAC)",
      copyright: "© 2026 Phil PARRIS. All Rights Reserved.",
      academicYear: "2026-2027"
    });

    const ScormAPI = (() => {
      let api = null;
      let isInitialized = false;
      const sessionStartTime = Date.now();

      function findAPI(win) {
        let attempts = 0;
        try {
          while (win && attempts < 10) {
            if (win.API) return win.API;
            if (win.parent && win.parent !== win) win = win.parent;
            else break;
            attempts++;
          }
        } catch (e) {}
        return null;
      }

      function getAPI() {
        if (api) return api;
        try {
          api = findAPI(window);
          if (!api && window.opener) api = findAPI(window.opener);
        } catch (e) {}
        return api;
      }

      function init() {
        const a = getAPI();
        if (a && !isInitialized) {
          try {
            const res = a.LMSInitialize("");
            if (res === "true" || res === true) {
              isInitialized = true;
              const status = a.LMSGetValue("cmi.core.lesson_status");
              if (!status || status === "not attempted") {
                a.LMSSetValue("cmi.core.lesson_status", "incomplete");
                a.LMSCommit("");
              }
            }
          } catch (e) {}
        }
      }

      function formatScormTime(ms) {
        const totalSec = Math.floor(ms / 1000);
        const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
        const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
      }

      function setProgress(locationStr, markCompleted = false) {
        const a = getAPI();
        if (a && isInitialized) {
          try {
            if (locationStr) a.LMSSetValue("cmi.core.lesson_location", String(locationStr));
            if (markCompleted) a.LMSSetValue("cmi.core.lesson_status", "completed");
            a.LMSCommit("");
          } catch (e) {}
        }
      }

      function finish() {
        const a = getAPI();
        if (a && isInitialized) {
          try {
            a.LMSSetValue("cmi.core.session_time", formatScormTime(Date.now() - sessionStartTime));
            a.LMSCommit("");
            a.LMSFinish("");
            isInitialized = false;
          } catch (e) {}
        }
      }

      return {
        init,
        setProgress,
        finish,
        isConnected: () => Boolean(getAPI() && isInitialized)
      };
    })();
