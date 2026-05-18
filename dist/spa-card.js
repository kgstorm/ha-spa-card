class HaSpaCard extends HTMLElement {
  setConfig(config) {
    this.config = Object.assign({}, config || {});
    this._normalizeConfig();

    if (!this._container) {
      this._container = document.createElement('div');
      this._container.style.padding = '0';
      this._container.style.fontFamily = 'var(--paper-font-body1_-_font-family)';
      this._container.innerHTML = `
        <ha-card>
          <style>
            /* CSS-driven side stacks positioned relative to the display circle. */
            .circle { --side-width: 84px; --side-gap: 5px; --gap-from-circle: 16px; --circle-size: 260px; position:relative }
            .spa-left, .spa-right { position:absolute; top:0; bottom:0; margin:auto 0; display:flex; flex-direction:column; gap:var(--side-gap); padding:6px 6px; box-sizing:border-box; width: var(--side-width); align-items:center; justify-content:center }
            .spa-left { left: calc(-1 * (var(--side-width) + var(--gap-from-circle))); }
            .spa-right { right: calc(-1 * (var(--side-width) + var(--gap-from-circle))); }

            .spa-left > div, .spa-right > div { width:100%; display:flex; align-items:center; justify-content:center; gap:8px }
            .spa-left > div > div, .spa-right > div > div { display:none }

            .side-button { position:relative; z-index:auto; width:100%; max-width:100%; box-sizing:border-box; height:44px; border-radius:6px; border:2px solid rgba(0,0,0,0.28); background:linear-gradient(var(--side-button-bg-start,#ffffff),var(--side-button-bg-end,#efefef)); color:var(--primary-text-color,#000); display:flex; align-items:center; justify-content:center; box-shadow:0 8px 18px rgba(0,0,0,0.10); transition: transform .12s ease, box-shadow .12s ease; font-weight:700; font-size:14px; text-align:center; padding:6px; overflow:visible; cursor:pointer; }

            @media (max-width: 520px) {
              .circle { --circle-size: 200px; --side-width: 64px; --gap-from-circle: 10px; --side-gap: 4px; }
              .circle .meas { font-size:42px; }
              .set-row { font-size:14px; margin-top:2px; transform: translateY(-24px); }
              .inner-sensors { bottom:12px; width:56%; }
              .side-button { height:38px; font-size:13px; padding:4px; }
            }
            @media (max-width: 420px) {
              .circle { --side-width: 70px; --gap-from-circle: 10px; --side-gap: 5px; }
            }

            .side-button.left { padding-right:10px; }
            .side-button.right { padding-left:10px; }

            @media (hover: hover) and (pointer: fine) {
              .side-button:hover { transform: translateX(6px); box-shadow:0 14px 28px rgba(0,0,0,0.14); }
              .side-button.right:hover { transform: translateX(-6px); }
            }

            .side-button ha-icon { color: inherit; }

            .side-button.tap { transform: scale(0.96) !important; box-shadow:0 6px 14px rgba(0,0,0,0.12) !important; transition: transform .08s ease, box-shadow .08s ease !important; }
            .side-button.right.tap { transform: scale(0.96) !important; }

            @media (prefers-color-scheme: dark) {
              .side-button { border-color: rgba(255,255,255,0.06); background: linear-gradient(#2a2a2a,#1d1d1d); box-shadow: 0 6px 14px rgba(0,0,0,0.6); color: var(--primary-text-color,#fff); }
              .side-button:hover { box-shadow: 0 10px 20px rgba(0,0,0,0.6); }
            }

            .side-button::after { display: none; }
            .side-button[disabled] { opacity:0.5; cursor:not-allowed; pointer-events:none; }

            .circle { background:linear-gradient(#ffffff,#fafafa); box-shadow: inset 0 0 0 6px var(--primary-color, #03A9F4); position:relative; width:var(--circle-size,260px); height:var(--circle-size,260px); border-radius:50%; }

              .card-title { font-size:18px; font-weight:600; margin-bottom:8px; text-align:center; color:var(--primary-text-color); }

            ha-card, #big { overflow: visible }
          </style>
          <div style="display:flex;align-items:center;justify-content:center;padding:18px">
            <div id="big" style="display:flex;flex-direction:column;align-items:center;justify-content:center">
              <div id="card_title" class="card-title" style="display:none"></div>
              <div class="circle" style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--paper-card-background-color);box-shadow: inset 0 0 0 6px var(--primary-color, #03A9F4);">
                <div class="meas" style="font-size:60px;font-weight:700">—</div>
                <div class="set-row" style="margin-top:12px;font-size:18px;color:var(--secondary-text-color)">Set: <span class="set">—</span></div>

                <div class="inner-sensors" style="position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:48%;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:auto">
                  <div class="sensor heater" role="img" aria-label="Heater" style="display:flex;align-items:center;justify-content:center;">
                    <ha-icon id="heater_icon" icon="mdi:fire" style="width:32px;height:32px;color:var(--disabled-text-color,#bdbdbd);transform:translateY(-8px);transition:transform .18s ease,filter .18s ease,color .18s ease"></ha-icon>
                  </div>
                  <div class="sensor pump" role="img" aria-label="Pump" style="display:flex;align-items:center;justify-content:center;">
                    <ha-icon id="pump_icon" icon="mdi:fan" style="width:34px;height:34px;color:var(--disabled-text-color,#bdbdbd);transform:translateY(12px);transition:transform .18s ease,filter .18s ease,color .18s ease"></ha-icon>
                  </div>
                  <div class="sensor lights" role="img" aria-label="Lights" style="display:flex;align-items:center;justify-content:center;">
                    <ha-icon id="lights_icon" icon="mdi:string-lights" style="width:32px;height:32px;color:var(--disabled-text-color,#bdbdbd);transform:translateY(-8px);transition:transform .18s ease,filter .18s ease,color .18s ease"></ha-icon>
                  </div>
                </div>

                <!-- Left side stack: Set Cold (top), Temp Down (middle), Lights (bottom) -->
                <div class="spa-left">
                  <div style="display:flex;align-items:center;gap:8px">
                    <div style="flex:0 0 10px"></div>
                    <button id="set_cold_btn" class="side-button left" title="Set Cold">Set Cold</button>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div style="flex:0 0 10px"></div>
                    <button id="temp_down_btn" class="side-button left" title="Temp Down"><ha-icon icon="mdi:chevron-down" style="vertical-align:middle"></ha-icon></button>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div style="flex:0 0 10px"></div>
                    <button id="lights_btn" class="side-button left" title="Lights"><ha-icon icon="mdi:lightbulb" style="vertical-align:middle"></ha-icon></button>
                  </div>
                </div>

                <!-- Right side stack: Set Hot (top), Temp Up (middle), Pump (bottom) -->
                <div class="spa-right">
                  <div style="display:flex;align-items:center;gap:8px">
                    <button id="set_hot_btn" class="side-button right" title="Set Hot">Set Hot</button>
                    <div style="flex:0 0 10px"></div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <button id="temp_up_btn" class="side-button right" title="Temp Up"><ha-icon icon="mdi:chevron-up" style="vertical-align:middle"></ha-icon></button>
                    <div style="flex:0 0 10px"></div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <button id="pump_btn" class="side-button right" title="Pump"><ha-icon icon="mdi:fan" style="vertical-align:middle"></ha-icon></button>
                    <div style="flex:0 0 10px"></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </ha-card>
      `;
      this.appendChild(this._container);
    }

    // title
    const titleText = this.config.title || '';
    const titleEl = this.querySelector('#card_title');
    if (titleEl) { titleEl.textContent = titleText; titleEl.style.display = titleText ? 'block' : 'none'; }

    // wire up buttons (idempotent)
    const setupBtn = (sel, handler) => {
      const el = this.querySelector(sel);
      if (!el || el.__hasClick) return;
      el.addEventListener('click', handler.bind(this));
      el.addEventListener('click', () => {
        el.classList.add('tap');
        if (el.__tapTimeout) clearTimeout(el.__tapTimeout);
        el.__tapTimeout = setTimeout(() => el.classList.remove('tap'), 140);
      });
      el.__hasClick = true;
    };

    setupBtn('#temp_up_btn', this._onTempUp);
    setupBtn('#temp_down_btn', this._onTempDown);
    setupBtn('#set_hot_btn', this._onSetHot);
    setupBtn('#set_cold_btn', this._onSetCold);
    setupBtn('#pump_btn', this._onPump);
    setupBtn('#lights_btn', this._onLights);

    // show/hide preset buttons
    const showPresets = this.config.show_presets !== false;
    const setHotEl = this.querySelector('#set_hot_btn');
    const setColdEl = this.querySelector('#set_cold_btn');
    if (setHotEl) setHotEl.style.display = showPresets ? 'flex' : 'none';
    if (setColdEl) setColdEl.style.display = showPresets ? 'flex' : 'none';

    // Keep two-button as default; in one-button mode show only a single cycle button.
    const mode = this.config.temp_control_mode === 'one_button' ? 'one_button' : 'two_button';
    const direction = this.config.temp_cycle_direction === 'down' ? 'down' : 'up';
    const tempUpEl = this.querySelector('#temp_up_btn');
    const tempDownEl = this.querySelector('#temp_down_btn');
    if (mode === 'one_button') {
      if (tempUpEl) {
        tempUpEl.style.display = direction === 'up' ? 'flex' : 'none';
        tempUpEl.title = 'Temp Cycle';
      }
      if (tempDownEl) {
        tempDownEl.style.display = direction === 'down' ? 'flex' : 'none';
        tempDownEl.title = 'Temp Cycle';
      }
    } else {
      if (tempUpEl) {
        tempUpEl.style.display = 'flex';
        tempUpEl.title = 'Temp Up';
      }
      if (tempDownEl) {
        tempDownEl.style.display = 'flex';
        tempDownEl.title = 'Temp Down';
      }
    }

    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _normalizeConfig() {
    const cfg = this.config;
    if (cfg.preset_hot === undefined) cfg.preset_hot = 103;
    if (cfg.preset_cold === undefined) cfg.preset_cold = 98;
    if (cfg.show_presets === undefined) cfg.show_presets = true;
    if (!cfg.temp_unit) cfg.temp_unit = 'F';
    if (!cfg.temp_control_mode) cfg.temp_control_mode = 'two_button';
    if (!cfg.temp_cycle_direction) cfg.temp_cycle_direction = 'up';
    if (cfg.temp_min === undefined) cfg.temp_min = 80;
    if (cfg.temp_max === undefined) cfg.temp_max = 104;
  }

  _update() {
    if (!this._hass || !this.config || !this._container) return;

    const getState = id => id && this._hass.states && this._hass.states[id] ? this._hass.states[id] : null;

    const fmt = (s) => {
      if (!s || s.state === 'unknown' || s.state === 'unavailable') return '—';
      let n = Number(s.state);
      if (!Number.isFinite(n)) return String(s.state);
      let unit = this.config.temp_unit || (s.attributes && s.attributes.unit_of_measurement ? s.attributes.unit_of_measurement : '');
      n = Math.round(n * 10) / 10;
      return `${n}°${unit}`;
    };

    const measSpan = this.querySelector('#big .meas');
    const setSpan = this.querySelector('#big .set');
    if (measSpan) measSpan.textContent = fmt(getState(this.config.entity_temp_current));
    if (setSpan) setSpan.textContent = fmt(getState(this.config.entity_temp_set));

    const heaterState = getState(this.config.entity_heater_status);
    const pumpState = getState(this.config.entity_pump_status);
    const lightsState = getState(this.config.entity_lights_status);

    const heaterIcon = this.querySelector('#heater_icon');
    const pumpIcon = this.querySelector('#pump_icon');
    const lightsIcon = this.querySelector('#lights_icon');
    const offColor = 'var(--disabled-text-color,#bdbdbd)';

    if (heaterIcon) {
      const isOn = heaterState && heaterState.state === 'on';
      heaterIcon.style.color = isOn ? '#ff7043' : offColor;
      heaterIcon.style.filter = isOn ? 'drop-shadow(0 0 8px rgba(255,112,67,0.9))' : 'none';
    }
    if (pumpIcon) {
      const isOn = pumpState && pumpState.state === 'on';
      pumpIcon.style.color = isOn ? '#03a9f4' : offColor;
      pumpIcon.style.filter = isOn ? 'drop-shadow(0 0 8px rgba(3,169,244,0.9))' : 'none';
    }
    if (lightsIcon) {
      const isOn = lightsState && lightsState.state === 'on';
      lightsIcon.style.color = isOn ? '#ffd54f' : offColor;
      lightsIcon.style.filter = isOn ? 'drop-shadow(0 0 10px rgba(255,213,79,0.9))' : 'none';
    }

    // disable all buttons while busy
    ['#temp_up_btn', '#temp_down_btn', '#set_hot_btn', '#set_cold_btn', '#pump_btn', '#lights_btn'].forEach(sel => {
      const btn = this.querySelector(sel);
      if (btn) btn.disabled = !!this._busy;
    });
  }

  _getNumericState(entityId) {
    if (!entityId || !this._hass || !this._hass.states) return null;
    const s = this._hass.states[entityId];
    if (!s || s.state === 'unknown' || s.state === 'unavailable') return null;
    const n = Number(s.state);
    return Number.isFinite(n) ? n : null;
  }

  _sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async _pressButton(entityId) {
    if (!entityId || !this._hass) return;
    await this._hass.callService('button', 'press', { entity_id: entityId });
  }

  _getTempLimits() {
    let min = Number(this.config.temp_min);
    let max = Number(this.config.temp_max);
    if (!Number.isFinite(min)) min = 80;
    if (!Number.isFinite(max)) max = 104;
    min = Math.round(min);
    max = Math.round(max);
    if (max < min) {
      const t = min;
      min = max;
      max = t;
    }
    return { min, max, span: max - min + 1 };
  }

  _clampInt(value, min, max) {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  _getCycleButtonEntity() {
    if (this.config.entity_button_temp_cycle) return this.config.entity_button_temp_cycle;
    const direction = this.config.temp_cycle_direction === 'down' ? 'down' : 'up';
    if (direction === 'down') return this.config.entity_button_temp_down || this.config.entity_button_temp_up;
    return this.config.entity_button_temp_up || this.config.entity_button_temp_down;
  }

  async _setToTarget(target) {
    if (this._busy) return;
    this._busy = true;
    this._update();
    try {
      const mode = this.config.temp_control_mode === 'one_button' ? 'one_button' : 'two_button';
      if (mode === 'one_button') {
        const { min, max, span } = this._getTempLimits();
        const direction = this.config.temp_cycle_direction === 'down' ? 'down' : 'up';
        const cycleEntity = this._getCycleButtonEntity();
        const pressDelay = 280;
        const verifyDelay = 500;
        const maxAttempts = 4;
        const targetInt = this._clampInt(target, min, max);
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          const cur = this._getNumericState(this.config.entity_temp_set);
          if (cur === null) break;
          const curInt = this._clampInt(cur, min, max);
          if (curInt === targetInt) return;
          const presses = direction === 'down'
            ? ((curInt - targetInt + span) % span)
            : ((targetInt - curInt + span) % span);
          const total = Math.min(Math.max(presses, 0), span);
          if (total === 0) return;
          for (let i = 0; i < total; i++) {
            try { await this._pressButton(cycleEntity); } catch (e) { console.warn('spa-card: cycle press failed', e); }
            await this._sleep(pressDelay);
          }
          await this._sleep(verifyDelay);
        }
        return;
      }

      const maxAttempts = 6;
      const pressDelay = 280;
      const verifyDelay = 500;
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const cur = this._getNumericState(this.config.entity_temp_set);
        if (cur === null) break;
        const diff = Math.round(target - cur);
        if (diff === 0) return;
        const times = Math.min(Math.abs(diff), 10);
        const entityToPress = diff > 0 ? this.config.entity_button_temp_up : this.config.entity_button_temp_down;
        for (let i = 0; i < times; i++) {
          try { await this._pressButton(entityToPress); } catch (e) { console.warn('spa-card: press failed', e); }
          await this._sleep(pressDelay);
        }
        await this._sleep(verifyDelay);
      }
    } finally {
      this._busy = false;
      this._update();
    }
  }

  async _onTempUp() {
    if (this._busy) return;
    this._busy = true;
    this._update();
    const mode = this.config.temp_control_mode === 'one_button' ? 'one_button' : 'two_button';
    const entityId = mode === 'one_button' ? this._getCycleButtonEntity() : this.config.entity_button_temp_up;
    try { await this._pressButton(entityId); } catch (e) { console.warn(e); }
    this._busy = false;
    this._update();
  }

  async _onTempDown() {
    if (this._busy) return;
    this._busy = true;
    this._update();
    const mode = this.config.temp_control_mode === 'one_button' ? 'one_button' : 'two_button';
    const entityId = mode === 'one_button' ? this._getCycleButtonEntity() : this.config.entity_button_temp_down;
    try { await this._pressButton(entityId); } catch (e) { console.warn(e); }
    this._busy = false;
    this._update();
  }

  async _onPump() {
    if (this._busy) return;
    this._busy = true;
    this._update();
    try { await this._pressButton(this.config.entity_button_pump); } catch (e) { console.warn(e); }
    this._busy = false;
    this._update();
  }

  async _onLights() {
    if (this._busy) return;
    this._busy = true;
    this._update();
    try { await this._pressButton(this.config.entity_button_lights); } catch (e) { console.warn(e); }
    this._busy = false;
    this._update();
  }

  async _onSetHot() {
    const target = Number(this.config.preset_hot);
    if (!Number.isFinite(target)) return;
    await this._setToTarget(target);
  }

  async _onSetCold() {
    const target = Number(this.config.preset_cold);
    if (!Number.isFinite(target)) return;
    await this._setToTarget(target);
  }

  getCardSize() {
    return 3;
  }

  static async getConfigElement() {
    if (!customElements.get('spa-card-editor')) {
      class HaSpaCardEditor extends HTMLElement {
        set hass(hass) {
          this._hass = hass;
          // Re-render to refresh autocomplete options from current entity list.
          if (this._inited) this._render();
        }

        setConfig(config) {
          const prevMode = this._config && this._config.temp_control_mode;
          const nextMode = config && config.temp_control_mode;
          this._config = Object.assign({}, config || {});
          if (!this._inited) {
            this._render();
            this._inited = true;
            return;
          }
          if ((prevMode || 'two_button') !== (nextMode || 'two_button')) {
            this._render();
            return;
          }
          // update fields in-place without re-rendering (preserve caret/focus)
          const fields = [
            'title', 'entity_temp_current', 'entity_temp_set',
            'entity_heater_status', 'entity_pump_status', 'entity_lights_status',
            'entity_button_temp_up', 'entity_button_temp_down',
            'entity_button_temp_cycle', 'entity_button_pump', 'entity_button_lights',
            'preset_hot', 'preset_cold', 'temp_unit',
            'temp_cycle_direction', 'temp_min', 'temp_max'
          ];
          fields.forEach(key => {
            const el = this.querySelector(`#${key}`);
            if (el && document.activeElement !== el) {
              el.value = this._config[key] !== undefined ? this._config[key] : '';
            }
          });
        }

        _render() {
          this.innerHTML = '';
          const container = document.createElement('div');
          container.style.cssText = 'padding:8px;display:flex;flex-direction:column;gap:8px;';
          const isOneButton = this._config.temp_control_mode === 'one_button';
          const isDarkMode = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
          const sectionBorderColor = isDarkMode ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.12)';

          const entityListId = 'spa-card-entity-list';
          const entityIds = this._hass && this._hass.states ? Object.keys(this._hass.states).sort() : [];
          const dataList = document.createElement('datalist');
          dataList.id = entityListId;
          entityIds.forEach(entityId => {
            const option = document.createElement('option');
            option.value = entityId;
            dataList.appendChild(option);
          });

          const makeField = (labelText, id, type = 'text') => {
            const wrapper = document.createElement('div');
            wrapper.style.cssText = 'display:flex;flex-direction:column;';
            const label = document.createElement('label');
            label.textContent = labelText;
            label.style.cssText = 'font-size:13px;margin-bottom:4px;';
            const input = document.createElement('input');
            input.id = id;
            input.type = type === 'entity' ? 'text' : type;
            input.style.cssText = 'padding:6px 8px;font-size:14px;border:1px solid rgba(0,0,0,0.12);border-radius:4px;';
            if (type === 'number') input.step = '1';
            if (type === 'entity') {
              input.setAttribute('list', entityListId);
              input.autocomplete = 'off';
              input.spellcheck = false;
            }
            input.value = this._config[id] !== undefined ? this._config[id] : '';
            wrapper.appendChild(label);
            wrapper.appendChild(input);
            return wrapper;
          };

          const makeSection = (title) => {
            const section = document.createElement('div');
            section.style.cssText = `margin-top:8px;padding-top:8px;border-top:1px solid ${sectionBorderColor};`;
            const heading = document.createElement('div');
            heading.textContent = title;
            heading.style.cssText = 'font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--secondary-text-color);margin-bottom:8px;';
            section.appendChild(heading);
            return section;
          };

          // General
          const displaySection = makeSection('Display');
          [
            ['Title (optional)', 'title'],
            ['Current temp entity (optional)', 'entity_temp_current', 'entity'],
            ['Set temp entity (optional)', 'entity_temp_set', 'entity'],
            ['Heater status entity (optional)', 'entity_heater_status', 'entity'],
            ['Pump status entity (optional)', 'entity_pump_status', 'entity'],
            ['Lights status entity (optional)', 'entity_lights_status', 'entity'],
          ].forEach(([lbl, id, type]) => displaySection.appendChild(makeField(lbl, id, type)));
          container.appendChild(displaySection);

          // Temperature controls
          const tempSection = makeSection('Temperature Control');
          const unitRow = document.createElement('div');
          unitRow.style.display = 'flex';
          unitRow.style.alignItems = 'center';
          unitRow.style.gap = '10px';
          const unitLabel = document.createElement('label');
          unitLabel.textContent = 'Temperature unit';
          unitLabel.style.fontSize = '13px';
          unitRow.appendChild(unitLabel);
          ['C','F'].forEach(unit => {
            const btn = document.createElement('button');
            btn.textContent = `°${unit}`;
            btn.type = 'button';
            btn.style.cssText = 'margin-left:4px;padding:2px 12px;border-radius:8px;border:1px solid #b0b0b0;background:#f7f7f7;font-size:15px;font-weight:700;cursor:pointer;';
            if (this._config.temp_unit === unit) btn.style.background = '#1976d2', btn.style.color = '#fff';
            btn.addEventListener('click', () => {
              this._config.temp_unit = unit;
              this._render();
              this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config } }));
            });
            unitRow.appendChild(btn);
          });
          tempSection.appendChild(unitRow);

          // Number of temp buttons selector
          const tempButtonsRow = document.createElement('div');
          tempButtonsRow.style.display = 'flex';
          tempButtonsRow.style.alignItems = 'center';
          tempButtonsRow.style.gap = '10px';
          const tempButtonsLabel = document.createElement('label');
          tempButtonsLabel.textContent = 'Number of temp buttons';
          tempButtonsLabel.style.fontSize = '13px';
          tempButtonsRow.appendChild(tempButtonsLabel);
          ['1', '2'].forEach(count => {
            const btn = document.createElement('button');
            btn.textContent = count;
            btn.type = 'button';
            btn.style.cssText = 'margin-left:4px;padding:2px 12px;border-radius:8px;border:1px solid #b0b0b0;background:#f7f7f7;font-size:15px;font-weight:700;cursor:pointer;';
            const active = (count === '1' && isOneButton) || (count === '2' && !isOneButton);
            if (active) {
              btn.style.background = '#1976d2';
              btn.style.color = '#fff';
            }
            btn.addEventListener('click', () => {
              this._config.temp_control_mode = count === '1' ? 'one_button' : 'two_button';
              this._render();
              this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config } }));
            });
            tempButtonsRow.appendChild(btn);
          });
          tempSection.appendChild(tempButtonsRow);

          const tempHelp = document.createElement('div');
          tempHelp.style.cssText = 'font-size:12px;color:var(--secondary-text-color);margin-top:-2px;';
          tempHelp.textContent = isOneButton
            ? 'One-button mode cycles setpoint by 1 and wraps at min/max limits.'
            : 'Two-button mode uses separate entities for Temp Up and Temp Down.';
          tempSection.appendChild(tempHelp);

          // Temp button entities (conditional)
          if (isOneButton) {
            tempSection.appendChild(makeField('Temp cycle button entity (optional)', 'entity_button_temp_cycle', 'entity'));

            const cycleDirectionRow = document.createElement('div');
            cycleDirectionRow.style.display = 'flex';
            cycleDirectionRow.style.alignItems = 'center';
            cycleDirectionRow.style.gap = '10px';
            const cycleDirectionLabel = document.createElement('label');
            cycleDirectionLabel.textContent = 'Temp cycle direction';
            cycleDirectionLabel.style.fontSize = '13px';
            cycleDirectionRow.appendChild(cycleDirectionLabel);
            ['up', 'down'].forEach(direction => {
              const btn = document.createElement('button');
              btn.textContent = direction;
              btn.type = 'button';
              btn.style.cssText = 'margin-left:4px;padding:2px 12px;border-radius:8px;border:1px solid #b0b0b0;background:#f7f7f7;font-size:15px;font-weight:700;cursor:pointer;';
              if ((this._config.temp_cycle_direction || 'up') === direction) {
                btn.style.background = '#1976d2';
                btn.style.color = '#fff';
              }
              btn.addEventListener('click', () => {
                this._config.temp_cycle_direction = direction;
                this._render();
                this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config } }));
              });
              cycleDirectionRow.appendChild(btn);
            });
            tempSection.appendChild(cycleDirectionRow);
            tempSection.appendChild(makeField('Temp minimum', 'temp_min', 'number'));
            tempSection.appendChild(makeField('Temp maximum', 'temp_max', 'number'));
          } else {
            tempSection.appendChild(makeField('Temp up button entity (optional)', 'entity_button_temp_up', 'entity'));
            tempSection.appendChild(makeField('Temp down button entity (optional)', 'entity_button_temp_down', 'entity'));
          }
          container.appendChild(tempSection);

          // Other button entities
          const actionsSection = makeSection('Actions');
          actionsSection.appendChild(makeField('Pump button entity (optional)', 'entity_button_pump', 'entity'));
          actionsSection.appendChild(makeField('Lights button entity (optional)', 'entity_button_lights', 'entity'));
          container.appendChild(actionsSection);

          // Preset targets
          const presetsSection = makeSection('Presets');
          presetsSection.appendChild(makeField('Preset hot temp', 'preset_hot', 'number'));
          presetsSection.appendChild(makeField('Preset cold temp', 'preset_cold', 'number'));
          container.appendChild(presetsSection);

          let timeout = null;
          const dispatch = () => {
            const cfg = { type: 'custom:spa-card' };
            ['title', 'entity_temp_current', 'entity_temp_set',
             'entity_heater_status', 'entity_pump_status', 'entity_lights_status',
             'entity_button_temp_up', 'entity_button_temp_down',
             'entity_button_temp_cycle', 'entity_button_pump', 'entity_button_lights',
             'temp_cycle_direction'].forEach(key => {
              const val = (container.querySelector(`#${key}`) || {}).value;
              if (val && val.trim()) cfg[key] = val.trim();
            });
            ['preset_hot', 'preset_cold', 'temp_min', 'temp_max'].forEach(key => {
              const val = (container.querySelector(`#${key}`) || {}).value;
              if (val !== '') { const n = Number(val); if (Number.isFinite(n)) cfg[key] = n; }
            });
            if (this._config.temp_unit) cfg.temp_unit = this._config.temp_unit;
            cfg.temp_control_mode = this._config.temp_control_mode === 'one_button' ? 'one_button' : 'two_button';
            if (cfg.temp_control_mode === 'one_button') {
              cfg.temp_cycle_direction = this._config.temp_cycle_direction === 'down' ? 'down' : 'up';
            }
            this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: cfg } }));
          };

          container.querySelectorAll('input').forEach(i => {
            i.addEventListener('input', () => {
              if (timeout) clearTimeout(timeout);
              timeout = setTimeout(dispatch, 250);
            });
          });

          this.appendChild(container);
          this.appendChild(dataList);
        }
      }
      customElements.define('spa-card-editor', HaSpaCardEditor);
    }
    return document.createElement('spa-card-editor');
  }

  static getStubConfig() {
    return {
      type: 'custom:spa-card',
      title: '',
      preset_hot: 103,
      preset_cold: 98,
      temp_unit: 'F',
      temp_control_mode: 'two_button',
      temp_cycle_direction: 'up',
      temp_min: 80,
      temp_max: 104
    };
  }
}

if (!customElements.get('spa-card')) {
  customElements.define('spa-card', HaSpaCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'spa-card',
  name: 'Spa Card',
  description: 'Generic spa control card: set temps, lights, pumps, and view status',
  preview: true,
  documentationURL: 'https://github.com/kgstorm/ha-spa-card'
});
