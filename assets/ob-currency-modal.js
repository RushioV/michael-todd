/* eslint-env es6 */
class CurrencyModal extends HTMLElement {
    constructor() {
      super()
      this.modal = this.querySelector('.currency-modal')
      this.modalContentFront = this.querySelector('.front-modal')
      this.modalContentBack = this.querySelector('.back-modal')
      this.closeSpanX = this.querySelector('span.currency-modal__close-btn')
      this.closeModalBtn = this.querySelector('span.close_modal')
      this.locationFormFront = this.querySelector(
        'form[id=modal--localization][modal-side=front]'
      )
      this.locationFormBack = this.querySelector(
        'form[id=modal--localization][modal-side=back]'
      )
      this.load()
      this.updateSelectedLocale()
    }
  
    load() {
      this.addListeners()
    }
  
    updateSelectedLocale() {
      const localeSelector = this.querySelector('[name=locale_code]')
      if (localeSelector) {
        localeSelector.value = window.Shopify.locale
      }
    }
  
    addListeners() {
      this.closeSpanX.addEventListener('click', () => {
        this.modal.style.display = 'none'
        document.body.classList.remove('overflow-hidden')
      })
      this.closeModalBtn.addEventListener('click', () => {
        this.modal.style.display = 'none'
        document.body.classList.remove('overflow-hidden')
      })
      window.onclick = function (event) {
        const modal = document.querySelector('.currency-modal')
        if (event.target === modal) {
          modal.style.display = 'none'
          document.body.classList.remove('overflow-hidden')
        }
      }
    }
  
    setLocationCookies() {
      let activeForm
      if (window.getComputedStyle(this.modalContentFront).display !== 'none') {
        activeForm = this.locationFormFront
      } else if (
        window.getComputedStyle(this.modalContentBack).display !== 'none'
      ) {
        activeForm = this.locationFormBack
      }
      const formData = new FormData(activeForm)
      for (let [key, value] of formData.entries()) {
        if (key === 'country_code') {
          setCookieOb('country_code', value, 365)
        } else if (key === 'locale_code') {
          setCookieOb('locale_code', value, 365)
          setCookieOb('i18next', value, 365)
        }
      }
    }
  
    showModal() {
      this.modalContentFront.style.display = 'none'
      this.modal.style.display = 'flex'
      this.modalContentBack.style.display = 'block'
      document.body.classList.add('overflow-hidden')
    }
  }
  
  customElements.define('ob-modal-currency-root', CurrencyModal)
  
  function setCookies() {
    const modalElement = document.querySelector('#ob-modal-currency-root')
    modalElement.setLocationCookies()
  }
  
  document
    .querySelectorAll('[name="country_code"]')
    .forEach(localizationModal => {
      localizationModal.addEventListener('change', function (event) {
        const flagList = localizationModal
          .closest('form')
          .querySelectorAll(`.flag_list span`)
        const currentFlag = event.target.value
        flagList.forEach(node => {
          if (
            node.dataset &&
            node.dataset.country &&
            node.dataset.country === currentFlag
          ) {
            node.style.display = 'block'
          } else {
            node.style.display = 'none'
          }
        })
      })
    })
  