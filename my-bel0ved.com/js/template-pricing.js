/**
 * Shared template pricing helpers (single-tier + Standard/Premium dual-tier).
 * Depends on window.TEMPLATES_DATA for lookups.
 */
(function (global) {
  'use strict';

  var WHATSAPP_PHONE = '97477115192';

  function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseOfferEndMs(dateStr) {
    if (!dateStr) return null;
    var m = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    var end = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 23, 59, 59, 999);
    var ms = end.getTime();
    return isNaN(ms) ? null : ms;
  }

  function isOfferActive(t) {
    if (!t || !t.offerEndDate) return true;
    var endMs = parseOfferEndMs(t.offerEndDate);
    if (endMs == null) return true;
    return Date.now() <= endMs;
  }

  function digitsFromPrice(priceStr) {
    if (priceStr == null || priceStr === '') return '';
    var m = String(priceStr).replace(/,/g, '').match(/\d+/);
    return m ? m[0] : '';
  }

  function formatDisplayPrice(digits) {
    var d = String(digits || '').replace(/\D/g, '');
    if (!d) return '';
    return '₹ ' + d + '/-';
  }

  function pickerShortPrice(priceStr) {
    var d = digitsFromPrice(priceStr);
    return d ? d + '/-' : '';
  }

  function hasPremium(t) {
    return !!(t && t.hasPremium === true);
  }

  function pickEffective(listPrice, offerPrice) {
    var offer = offerPrice && String(offerPrice).trim();
    if (offer) return offer;
    return listPrice && String(listPrice).trim() ? listPrice : '';
  }

  function normalizeTemplatePricing(t) {
    if (!t) return null;
    if (hasPremium(t)) {
      var stdList = t.standardPrice || t.price || '';
      var premList = t.premiumPrice || '';
      var stdEff = pickEffective(stdList, t.standardOfferPrice);
      var premEff = pickEffective(premList, t.premiumOfferPrice);
      return {
        hasPremium: true,
        standardList: stdList,
        premiumList: premList,
        standardEffective: stdEff,
        premiumEffective: premEff,
        standardOffer: t.standardOfferPrice || '',
        premiumOffer: t.premiumOfferPrice || ''
      };
    }
    var list = t.originalPrice || '';
    var eff = t.price || '';
    return {
      hasPremium: false,
      list: list,
      effective: eff || list || 'Contact for price',
      offerActive: !!(list && eff && list !== eff && isOfferActive(t))
    };
  }

  function effectiveStandardPrice(t) {
    var n = normalizeTemplatePricing(t);
    if (!n) return '';
    if (n.hasPremium) return n.standardEffective;
    return n.effective;
  }

  function effectivePremiumPrice(t) {
    var n = normalizeTemplatePricing(t);
    if (!n || !n.hasPremium) return '';
    return n.premiumEffective;
  }

  function hasActiveOffer(t, tier) {
    if (!t || !isOfferActive(t)) return false;
    var n = normalizeTemplatePricing(t);
    if (!n) return false;
    if (n.hasPremium) {
      if (tier === 'premium') {
        return !!(n.premiumList && n.premiumEffective && n.premiumList !== n.premiumEffective);
      }
      return !!(n.standardList && n.standardEffective && n.standardList !== n.standardEffective);
    }
    return !!(n.list && n.effective && n.list !== n.effective);
  }

  function formatPriceHtml(listPrice, effectivePrice, opts) {
    opts = opts || {};
    var originalClass = opts.originalClass || 'card-price-original';
    var currentClass = opts.currentClass || 'card-price-current';
    var eff = effectivePrice || listPrice || 'Contact for price';
    if (listPrice && effectivePrice && listPrice !== effectivePrice) {
      return (
        '<span class="' + originalClass + '">' + escapeHtml(listPrice) + '</span>' +
        '<span class="' + currentClass + '">' + escapeHtml(effectivePrice) + '</span>'
      );
    }
    return escapeHtml(eff);
  }

  function formatTierPriceHtml(t, tier, opts) {
    var n = normalizeTemplatePricing(t);
    if (!n || !n.hasPremium) return '';
    if (tier === 'premium') {
      return formatPriceHtml(n.premiumList, n.premiumEffective, opts);
    }
    return formatPriceHtml(n.standardList, n.standardEffective, opts);
  }

  function formatCardPricing(t) {
    var n = normalizeTemplatePricing(t);
    if (!n) return escapeHtml('Contact for price');
    if (n.hasPremium) {
      return (
        '<span class="card-price-pair">' +
          '<span class="card-price-pair-std">' + formatTierPriceHtml(t, 'standard') + '</span>' +
          '<span class="card-price-pair-sep" aria-hidden="true">|</span>' +
          '<span class="card-price-pair-prem">' +
            '<span class="card-price-prem-mark" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" focusable="false"><path d="M5 16L3 7l5.5 4L12 4l3.5 7L21 7l-2 9H5zm0 2h14v2H5v-2z"/></svg>' +
            '</span>' +
            formatTierPriceHtml(t, 'premium') +
          '</span>' +
        '</span>'
      );
    }
    return formatPriceHtml(n.list, n.effective);
  }

  function formatDetailPricingHtml(t) {
    var n = normalizeTemplatePricing(t);
    if (!n) return '';
    if (n.hasPremium) {
      return (
        '<div class="detail-pricing-tier" id="detail-pricing-standard">' +
          '<span class="detail-pricing-tier-label">Standard</span>' +
          '<div class="detail-pricing-tier-line">' + formatTierPriceHtml(t, 'standard', {
            originalClass: 'detail-price-original',
            currentClass: 'detail-price-current'
          }) + '</div>' +
        '</div>' +
        '<div class="detail-pricing-tier" id="detail-pricing-premium">' +
          '<span class="detail-pricing-tier-label">Premium</span>' +
          '<div class="detail-pricing-tier-line">' + formatTierPriceHtml(t, 'premium', {
            originalClass: 'detail-price-original',
            currentClass: 'detail-price-current'
          }) + '</div>' +
        '</div>'
      );
    }
    return formatPriceHtml(n.list, n.effective, {
      originalClass: 'detail-price-original',
      currentClass: 'detail-price-current'
    });
  }

  function formatSampleCardPrice(t) {
    var n = normalizeTemplatePricing(t);
    if (!n) return '';
    if (n.hasPremium) {
      return 'From ' + escapeHtml(n.standardEffective || 'Contact for price');
    }
    return escapeHtml(n.effective || 'Contact for price');
  }

  function getTemplateById(id) {
    var data = global.TEMPLATES_DATA;
    if (!data || !Array.isArray(data) || !id) return null;
    for (var i = 0; i < data.length; i++) {
      if (data[i] && data[i].id === id) return data[i];
    }
    return null;
  }

  function isPremiumFeatureLabel(label) {
    return /premium/i.test(String(label || ''));
  }

  function isNoiseFeatureLabel(label) {
    var s = String(label || '').toLowerCase();
    return s.indexOf('variant picker') !== -1 || s.indexOf('standard & premium') !== -1;
  }

  function cleanFeatureLabel(label) {
    return String(label || '')
      .replace(/\s*\(\s*premium\s*only\s*\)\s*$/i, '')
      .replace(/\s*\(\s*premium\s*\)\s*$/i, '')
      .replace(/\s*[-–—]\s*\(\s*premium\s*only\s*\)\s*$/i, '')
      .trim();
  }

  function extrasFromPremiumCaption(caption) {
    var s = String(caption || '').trim();
    if (!s) return [];
    s = s.replace(/^\(+/, '').replace(/\)+$/, '').trim();
    s = s.replace(/^adds\s+/i, '').trim();
    if (!s) return [];
    return s.split(/\s*\+\s*|\s*,\s*|\s*&\s*/).map(function (part) {
      return String(part || '').trim();
    }).filter(Boolean);
  }

  function getStandardFeatures(t) {
    if (!t || !Array.isArray(t.features)) return [];
    var out = [];
    for (var i = 0; i < t.features.length; i++) {
      var raw = t.features[i];
      if (!raw || isNoiseFeatureLabel(raw) || isPremiumFeatureLabel(raw)) continue;
      var cleaned = cleanFeatureLabel(raw);
      if (cleaned) out.push(cleaned);
    }
    return out;
  }

  function getPremiumExtras(t) {
    if (!t) return [];
    var out = [];
    if (Array.isArray(t.features)) {
      for (var i = 0; i < t.features.length; i++) {
        var raw = t.features[i];
        if (!raw || isNoiseFeatureLabel(raw) || !isPremiumFeatureLabel(raw)) continue;
        var cleaned = cleanFeatureLabel(raw);
        if (cleaned) out.push(cleaned);
      }
    }
    if (out.length) return out;
    return extrasFromPremiumCaption(t.premiumCaption);
  }

  function buildWhatsAppOrderUrl(templateName, variant, t, extras) {
    extras = extras || {};
    var name = templateName || 'template';
    var tierLabel = '';
    var priceStr = '';
    if (t && hasPremium(t)) {
      if (variant === 'premium') {
        tierLabel = 'Premium';
        priceStr = effectivePremiumPrice(t);
      } else {
        tierLabel = 'Standard';
        priceStr = effectiveStandardPrice(t);
      }
    } else if (t) {
      priceStr = effectiveStandardPrice(t);
    }
    if (extras.priceOverride) priceStr = extras.priceOverride;
    var lines = ['Hi..,'];
    if (tierLabel) {
      lines.push('I would like to order the ' + tierLabel + ' version of the template: ' + name + '.');
    } else {
      lines.push('I would like to create a custom website using the template : ' + name + '.');
    }
    if (priceStr) lines.push('Selected price: ' + priceStr + '.');
    if (extras.referralCode) {
      lines.push('Referral code: ' + String(extras.referralCode).trim() + '.');
    }
    lines.push('Kindly let me know what details you need.');
    return 'https://wa.me/' + WHATSAPP_PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function syncLegacyPriceFields(t) {
    if (!t) return;
    if (hasPremium(t)) {
      var eff = effectiveStandardPrice(t);
      if (eff) t.price = eff;
      delete t.originalPrice;
      return;
    }
    if (t.price) return;
    if (t.originalPrice) t.price = t.originalPrice;
  }

  function applyPricingString(t, key, value, clearWhenEmpty) {
    if (typeof value !== 'string') return;
    if (value.trim()) {
      t[key] = value;
    } else if (clearWhenEmpty) {
      delete t[key];
    }
  }

  function applyFirestorePricingToTemplate(t, data) {
    if (!t || !data) return;
    if (hasPremium(t)) {
      applyPricingString(t, 'standardPrice', data.standardPrice, false);
      applyPricingString(t, 'premiumPrice', data.premiumPrice, false);
      applyPricingString(t, 'standardOfferPrice', data.standardOfferPrice, true);
      applyPricingString(t, 'premiumOfferPrice', data.premiumOfferPrice, true);
    } else {
      if (typeof data.price === 'string' && data.price.trim()) t.price = data.price;
      applyPricingString(t, 'originalPrice', data.originalPrice, true);
    }
    applyPricingString(t, 'offerEndDate', data.offerEndDate, true);
    if (typeof data.isNew === 'boolean') t.isNew = data.isNew;
    syncLegacyPriceFields(t);
  }

  function loadTemplatePricingFromFirebase(templateId) {
    if (!templateId) return Promise.resolve();
    var db = global.appDb;
    if (db) {
      return db.collection('templatePricing').doc(templateId).get()
        .then(function (doc) {
          if (!doc.exists) return;
          var t = getTemplateById(templateId);
          if (t) applyFirestorePricingToTemplate(t, doc.data() || {});
        })
        .catch(function (err) {
          console.warn('TemplatePricing.loadTemplatePricingFromFirebase error:', err);
        });
    }
    if (global.OrderStats && global.OrderStats.mergeTemplatePricing) {
      return global.OrderStats.mergeTemplatePricing().catch(function () {});
    }
    return Promise.resolve();
  }

  function collectPickerPriceEls() {
    var els = [];
    function add(nodeList) {
      if (!nodeList) return;
      for (var i = 0; i < nodeList.length; i++) els.push(nodeList[i]);
    }
    var picker = document.getElementById('wed-variant-picker');
    if (picker) add(picker.querySelectorAll('.wed-variant-picker-btn-price'));
    var t9Picker = document.getElementById('wed9-session-choose') || document.getElementById('wed9-variant-picker');
    if (t9Picker) add(t9Picker.querySelectorAll('.wed9-choose-btn-price'));
    return els;
  }

  function setPickerPriceLoading(loading) {
    collectPickerPriceEls().forEach(function (el) {
      if (loading) {
        el.textContent = '';
        el.classList.add('is-price-loading');
        el.setAttribute('aria-busy', 'true');
      } else {
        el.classList.remove('is-price-loading');
        el.removeAttribute('aria-busy');
      }
    });
  }

  function paintVariantPickerPrices(templateId) {
    var t = getTemplateById(templateId);
    if (!t || !hasPremium(t)) return;

    var stdShort = pickerShortPrice(effectiveStandardPrice(t));
    var premShort = pickerShortPrice(effectivePremiumPrice(t));

    var picker = document.getElementById('wed-variant-picker');
    if (picker) {
      var stdBtn = picker.querySelector('[data-variant-choice="standard"] .wed-variant-picker-btn-price');
      var premBtn = picker.querySelector('[data-variant-choice="premium"] .wed-variant-picker-btn-price');
      if (stdBtn && stdShort) stdBtn.textContent = stdShort;
      if (premBtn && premShort) premBtn.textContent = premShort;
    }

    var t9Picker = document.getElementById('wed9-session-choose') || document.getElementById('wed9-variant-picker');
    if (t9Picker) {
      var t9Std = t9Picker.querySelector('[data-variant-choice="standard"] .wed9-choose-btn-price');
      var t9Prem = t9Picker.querySelector('[data-variant-choice="premium"] .wed9-choose-btn-price');
      if (t9Std && stdShort) t9Std.textContent = stdShort;
      if (t9Prem && premShort) t9Prem.textContent = premShort;
    }
  }

  function hydrateVariantPickerPrices(templateId) {
    setPickerPriceLoading(true);
    return loadTemplatePricingFromFirebase(templateId)
      .then(function () {
        setPickerPriceLoading(false);
        paintVariantPickerPrices(templateId);
      }, function () {
        setPickerPriceLoading(false);
        paintVariantPickerPrices(templateId);
      });
  }

  function parsePriceNum(priceStr) {
    if (priceStr == null || priceStr === '') return null;
    var m = String(priceStr).replace(/,/g, '').match(/[\d.]+/);
    return m ? parseFloat(m[0], 10) : null;
  }

  function getWeddingTemplates() {
    var data = global.TEMPLATES_DATA;
    if (!data || !Array.isArray(data)) return [];
    return data.filter(function (t) {
      return t && t.category === 'Wedding' && t.listed !== false;
    });
  }

  function mergeListPricingOverrides(t, override) {
    if (!t) return null;
    var copy = Object.assign({}, t);
    if (!override) return copy;
    if (hasPremium(copy)) {
      if (typeof override.standardPrice === 'string' && override.standardPrice.trim()) {
        copy.standardPrice = override.standardPrice;
      }
      if (typeof override.premiumPrice === 'string' && override.premiumPrice.trim()) {
        copy.premiumPrice = override.premiumPrice;
      }
    } else if (typeof override.originalPrice === 'string' && override.originalPrice.trim()) {
      copy.originalPrice = override.originalPrice;
    }
    return copy;
  }

  function getListPriceForOffer(t, tier) {
    if (!t) return '';
    if (hasPremium(t)) {
      if (tier === 'premium') return t.premiumPrice || '';
      return t.standardPrice || t.price || '';
    }
    return t.originalPrice || t.price || '';
  }

  function applyPercentDiscount(priceStr, percent) {
    var n = parsePriceNum(priceStr);
    if (n == null) return '';
    var pct = typeof percent === 'number' ? percent : parseFloat(percent, 10);
    if (isNaN(pct) || pct <= 0) return priceStr || '';
    if (pct >= 100) return formatDisplayPrice('0');
    var discounted = Math.round(n * (1 - pct / 100));
    if (discounted < 0) discounted = 0;
    return formatDisplayPrice(String(discounted));
  }

  function buildOfferFieldsForTemplate(t, percent, offerEndDate) {
    if (!t) return null;
    var end = offerEndDate && String(offerEndDate).trim() ? String(offerEndDate).trim() : '';
    if (hasPremium(t)) {
      var stdList = getListPriceForOffer(t, 'standard');
      var premList = getListPriceForOffer(t, 'premium');
      if (!stdList || !premList) return null;
      var stdOffer = applyPercentDiscount(stdList, percent);
      var premOffer = applyPercentDiscount(premList, percent);
      return {
        hasPremium: true,
        standardOfferPrice: stdOffer,
        premiumOfferPrice: premOffer,
        offerEndDate: end,
        price: stdOffer || stdList
      };
    }
    var list = getListPriceForOffer(t, 'single');
    if (!list) return null;
    var sale = applyPercentDiscount(list, percent);
    return {
      hasPremium: false,
      originalPrice: list,
      price: sale,
      offerEndDate: end
    };
  }

  function buildClearOfferFieldsForTemplate(t) {
    if (!t) return null;
    if (hasPremium(t)) {
      var stdList = getListPriceForOffer(t, 'standard');
      return {
        hasPremium: true,
        standardOfferPrice: '',
        premiumOfferPrice: '',
        offerEndDate: '',
        price: stdList || t.standardPrice || t.price || ''
      };
    }
    var list = t.originalPrice || t.price || '';
    return {
      hasPremium: false,
      price: list,
      originalPrice: '',
      offerEndDate: ''
    };
  }

  global.TemplatePricing = {
    WHATSAPP_PHONE: WHATSAPP_PHONE,
    escapeHtml: escapeHtml,
    digitsFromPrice: digitsFromPrice,
    formatDisplayPrice: formatDisplayPrice,
    pickerShortPrice: pickerShortPrice,
    hasPremium: hasPremium,
    normalizeTemplatePricing: normalizeTemplatePricing,
    effectiveStandardPrice: effectiveStandardPrice,
    effectivePremiumPrice: effectivePremiumPrice,
    hasActiveOffer: hasActiveOffer,
    formatPriceHtml: formatPriceHtml,
    formatTierPriceHtml: formatTierPriceHtml,
    formatCardPricing: formatCardPricing,
    formatDetailPricingHtml: formatDetailPricingHtml,
    formatSampleCardPrice: formatSampleCardPrice,
    getTemplateById: getTemplateById,
    getStandardFeatures: getStandardFeatures,
    getPremiumExtras: getPremiumExtras,
    cleanFeatureLabel: cleanFeatureLabel,
    buildWhatsAppOrderUrl: buildWhatsAppOrderUrl,
    syncLegacyPriceFields: syncLegacyPriceFields,
    hydrateVariantPickerPrices: hydrateVariantPickerPrices,
    parsePriceNum: parsePriceNum,
    isOfferActive: isOfferActive,
    getWeddingTemplates: getWeddingTemplates,
    mergeListPricingOverrides: mergeListPricingOverrides,
    getListPriceForOffer: getListPriceForOffer,
    applyPercentDiscount: applyPercentDiscount,
    buildOfferFieldsForTemplate: buildOfferFieldsForTemplate,
    buildClearOfferFieldsForTemplate: buildClearOfferFieldsForTemplate
  };
})(typeof window !== 'undefined' ? window : this);
