/* ============================================
   SPICE HAVEN — Book a Table JavaScript
   Handles: Time slot selection & reservation modal
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var slots     = document.querySelectorAll('.time-slot');
  var timeInput = document.getElementById('time');
  var openBtn   = document.querySelector('.book-btn');
  var popup     = document.getElementById('myForm');
  var closeBtn  = document.querySelector('.btn.cancel');

  // Time slot selection
  slots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      slots.forEach(function (s) { s.classList.remove('selected'); });
      slot.classList.add('selected');
      if (timeInput && slot.dataset.time) {
        timeInput.value = slot.dataset.time;
      }
    });
  });

  // Open reservation popup
  if (openBtn && popup) {
    openBtn.addEventListener('click', function () {
      popup.classList.add('active');
    });
  }

  // Close reservation popup
  function closePopup() {
    if (popup) {
      popup.classList.remove('active');
    }
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closePopup);
  }

  if (popup) {
    popup.addEventListener('click', function (e) {
      if (e.target === popup) {
        closePopup();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closePopup();
    }
  });
});
