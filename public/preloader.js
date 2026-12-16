      (function () {
        var preloader = document.getElementById('site-preloader');
        if (!preloader) return;

        var startedAt = window.performance && performance.now ? performance.now() : Date.now();
        var minimumVisible = 700;
        var finished = false;

        function finish() {
          if (finished) return;
          finished = true;

          var now = window.performance && performance.now ? performance.now() : Date.now();
          var wait = Math.max(0, minimumVisible - (now - startedAt));

          window.setTimeout(function () {
            document.documentElement.dataset.preloader = 'done';
            preloader.classList.add('site-preloader--hidden');
            preloader.setAttribute('aria-hidden', 'true');
            window.dispatchEvent(new Event('dmf:preloader-finished'));

            window.setTimeout(function () {
              if (preloader.parentNode) {
                preloader.parentNode.removeChild(preloader);
              }
            }, 520);
          }, wait);
        }

        var root = document.getElementById('root');
        if (root) {
          if (root.childElementCount > 0) {
            finish();
          } else if (window.MutationObserver) {
            var observer = new MutationObserver(function () {
              if (root.childElementCount > 0) {
                observer.disconnect();
                finish();
              }
            });
            observer.observe(root, { childList: true });
          }
        }

        window.addEventListener('load', finish, { once: true });
        window.setTimeout(finish, 4000);
      })();
