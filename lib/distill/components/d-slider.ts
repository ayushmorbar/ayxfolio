import * as d3 from 'd3';

export class DSlider extends HTMLElement {
  static get is() {
    return 'd-slider';
  }

  private root: ShadowRoot;
  private knob: HTMLDivElement;
  private trackFill: HTMLDivElement;
  private background: HTMLDivElement;

  private value: number = 0;
  private min: number = 0;
  private max: number = 100;
  private step: number = 1;

  private scale: d3.ScaleLinear<number, number>;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
    this.root.innerHTML = `
        <style>
          :host {
            position: relative;
            display: inline-block;
            width: 100%; /* Default to full width of container */
            min-width: 120px;
          }
          :host(:focus) { outline: none; }
          .background {
            padding: 9px 0;
            cursor: pointer;
            position: relative;
          }
          .track {
            height: 3px;
            width: 100%;
            border-radius: 2px;
            background-color: hsla(0, 0%, 0%, 0.2);
          }
          .track-fill {
            position: absolute;
            top: 9px;
            height: 3px;
            border-radius: 4px;
            background-color: var(--global-theme-color, hsl(200, 60%, 15%));
            pointer-events: none;
          }
           .knob-container {
            position: absolute;
            top: 10px;
            pointer-events: none;
          }
          .knob {
            position: absolute;
            top: -6px;
            left: -6px;
            width: 13px;
            height: 13px;
            background-color: var(--global-theme-color, hsl(200, 60%, 15%));
            border-radius: 50%;
            transition: transform 0.1s;
          }
        </style>
        <div class="background">
            <div class="track"></div>
            <div class="track-fill"></div>
            <div class="knob-container">
                <div class="knob"></div>
            </div>
        </div>
        `;

    this.background = this.root.querySelector('.background') as HTMLDivElement;
    this.trackFill = this.root.querySelector('.track-fill') as HTMLDivElement;
    this.knob = this.root.querySelector('.knob-container') as HTMLDivElement;

    this.scale = d3.scaleLinear().domain([this.min, this.max]).range([0, 1]).clamp(true);
  }

  connectedCallback() {
    this.updateAttributes();

    // D3 Drag
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const dragBehavior = d3.drag<HTMLDivElement, unknown>().on('start drag', (event: any) => {
      const rect = this.background.getBoundingClientRect();
      // d3.pointer is safer for getting coordinates relative to container
      // In D3 v6/v7 event.x is coordinate of subject.
      // We want coordinate of pointer relative to background.
      const [ptrX] = d3.pointer(event, this.background);

      const ratio = Math.max(0, Math.min(1, ptrX / rect.width));
      const val = this.scale.invert(ratio);
      this.update(val);
      this.dispatchEvent(new Event('input', { bubbles: true }));
    });

    d3.select(this.background).call(dragBehavior);
  }

  static get observedAttributes() {
    return ['min', 'max', 'value', 'step'];
  }

  attributeChangedCallback() {
    this.updateAttributes();
    this.render();
  }

  updateAttributes() {
    this.min = Number(this.getAttribute('min')) || 0;
    this.max = Number(this.getAttribute('max')) || 100;
    this.step = Number(this.getAttribute('step')) || 1;

    const valAttr = this.getAttribute('value');
    if (valAttr !== null) {
      this.value = Number(valAttr);
    }

    this.scale.domain([this.min, this.max]);
  }

  update(newValue: number) {
    // Quantize
    let v = newValue;
    if (this.step > 0) {
      v = Math.round(v / this.step) * this.step;
    }
    v = Math.max(this.min, Math.min(this.max, v));

    if (this.value !== v) {
      this.value = v;
      this.setAttribute('value', String(v));
      this.render();
    }
  }

  render() {
    const ratio = this.scale(this.value);
    this.knob.style.left = `${ratio * 100}%`;
    this.trackFill.style.width = `${ratio * 100}%`;
  }
}
