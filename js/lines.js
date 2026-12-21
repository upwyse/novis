/*
 * Líneas fucsias animadas (cinta de líneas sueltas) sobre fondo negro.
 * Recrea el motivo de líneas de Novis con <canvas>, sin dependencias.
 * Uso: <canvas class="novis-lines" data-ribbons="2"></canvas>
 */
(function () {
  'use strict';

  var FUCSIA = [229, 1, 86];        // #E50156
  var ROSA = [255, 77, 138];        // #FF4D8A

  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }

  function Ribbon(opts) {
    this.lines = opts.lines;        // cantidad de líneas en la cinta
    this.y = opts.y;                // centro vertical (0..1 del alto)
    this.amp = opts.amp;            // amplitud de la onda principal (0..1 del alto)
    this.width = opts.width;        // separación máxima entre líneas (0..1 del alto)
    this.freq = opts.freq;          // ondas a lo ancho
    this.twist = opts.twist;        // frecuencia del giro de la cinta
    this.speed = opts.speed;        // velocidad de desplazamiento
    this.phase = opts.phase || 0;
    this.alpha = opts.alpha || 1;
  }

  Ribbon.prototype.draw = function (ctx, w, h, time, pointer) {
    var n = this.lines;
    var step = Math.max(6, w / 180);
    var narrow = w < 700;
    var freq = narrow ? this.freq * 0.45 : this.freq;
    var twist = narrow ? this.twist * 0.6 : this.twist;
    var cy = narrow ? this.y * 0.42 : this.y;
    var amp = narrow ? this.amp * 0.6 : this.amp;
    var t = time * this.speed;
    var py = (pointer.y - 0.5) * h * 0.06;
    var px = (pointer.x - 0.5) * 0.6;

    for (var i = 0; i < n; i++) {
      var k = i / (n - 1);              // 0..1 posición de la línea dentro de la cinta
      var c = mix(FUCSIA, ROSA, k);
      // Las líneas del centro de la cinta son más intensas
      var a = (0.18 + 0.62 * Math.sin(Math.PI * k)) * this.alpha;
      ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')';
      ctx.beginPath();
      for (var x = -step; x <= w + step; x += step) {
        var u = x / w;                   // 0..1 a lo ancho
        var base = Math.sin(u * Math.PI * 2 * freq + t + this.phase + px) * amp * h;
        var swell = Math.sin(u * Math.PI * 2 * twist - t * 0.7 + this.phase * 1.3);
        var spread = (k - 0.5) * this.width * h * swell;
        var ripple = Math.sin(u * 9 + t * 1.6 + k * 2.2) * h * 0.006;
        var y = cy * h + base + spread + ripple + py;
        if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  };

  function Scene(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    var count = parseInt(canvas.getAttribute('data-ribbons') || '2', 10);
    this.variant = canvas.getAttribute('data-variant') || 'hero';
    if (this.variant === 'suave') {
      // Fondo claro: líneas tenues que recorren toda la sección
      this.ribbons = [
        new Ribbon({ lines: 44, y: 0.55, amp: 0.22, width: 0.42, freq: 0.5, twist: 0.45, speed: 0.12, phase: 0.6, alpha: 0.2 }),
        new Ribbon({ lines: 30, y: 0.4, amp: 0.18, width: 0.3, freq: 0.4, twist: 0.7, speed: 0.09, phase: 2.8, alpha: 0.12 })
      ].slice(0, count);
    } else if (this.variant === 'equipo') {
      // Página de equipo: tres cintas que cruzan la pantalla y avanzan con el scroll
      this.ribbons = [
        new Ribbon({ lines: 56, y: 0.72, amp: 0.12, width: 0.34, freq: 0.55, twist: 0.5, speed: 0.16, phase: 0.4, alpha: 0.85 }),
        new Ribbon({ lines: 40, y: 0.3, amp: 0.1, width: 0.26, freq: 0.42, twist: 0.75, speed: 0.12, phase: 2.6, alpha: 0.45 }),
        new Ribbon({ lines: 28, y: 0.52, amp: 0.18, width: 0.18, freq: 0.3, twist: 0.9, speed: 0.09, phase: 4.4, alpha: 0.25 })
      ].slice(0, count);
    } else if (this.variant === 'footer') {
      this.ribbons = [
        new Ribbon({ lines: 54, y: 0.6, amp: 0.16, width: 0.36, freq: 0.6, twist: 0.5, speed: 0.18, phase: 1.2, alpha: 0.9 }),
        new Ribbon({ lines: 36, y: 0.48, amp: 0.1, width: 0.24, freq: 0.45, twist: 0.7, speed: 0.12, phase: 3.6, alpha: 0.4 })
      ].slice(0, count);
    } else this.ribbons = [
      new Ribbon({ lines: 58, y: 0.58, amp: 0.16, width: 0.30, freq: 0.75, twist: 0.55, speed: 0.22, phase: 0.0, alpha: 1 }),
      new Ribbon({ lines: 46, y: 0.42, amp: 0.12, width: 0.22, freq: 0.55, twist: 0.8, speed: 0.16, phase: 2.4, alpha: 0.55 })
    ].slice(0, count);
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.running = false;
    this.visible = true;
    this.start = performance.now();
    this.frozenTime = 6.0;               // fotograma usado si el usuario reduce el movimiento

    this.resize = this.resize.bind(this);
    this.frame = this.frame.bind(this);
    this.onPointer = this.onPointer.bind(this);
    this.onMotionPref = this.onMotionPref.bind(this);

    window.addEventListener('resize', this.resize);
    canvas.parentElement.addEventListener('pointermove', this.onPointer);
    if (this.reduce.addEventListener) this.reduce.addEventListener('change', this.onMotionPref);

    var self = this;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        self.visible = entries[0].isIntersecting;
        self.update();
      }).observe(canvas);
    }
    this.resize();
    this.update();
  }

  Scene.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = this.canvas.getBoundingClientRect();
    this.w = r.width; this.h = r.height;
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.lineWidth = r.width < 600 ? 0.8 : 1;
    if (!this.running) this.draw(this.reduce.matches ? this.frozenTime : (performance.now() - this.start) / 1000);
  };

  Scene.prototype.onPointer = function (e) {
    var r = this.canvas.getBoundingClientRect();
    this.pointer.tx = (e.clientX - r.left) / r.width;
    this.pointer.ty = (e.clientY - r.top) / r.height;
  };

  Scene.prototype.onMotionPref = function () { this.update(); };

  Scene.prototype.update = function () {
    var shouldRun = this.visible && !this.reduce.matches;
    if (shouldRun && !this.running) {
      this.running = true;
      requestAnimationFrame(this.frame);
    } else if (!shouldRun) {
      this.running = false;
      this.draw(this.reduce.matches ? this.frozenTime : (performance.now() - this.start) / 1000);
    }
  };

  Scene.prototype.draw = function (time) {
    var ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = this.variant === 'suave' ? 'source-over' : 'lighter';
    if (this.variant === 'equipo') time += (window.scrollY || 0) * 0.0025;
    for (var i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].draw(ctx, this.w, this.h, time, this.pointer);
    }
    ctx.globalCompositeOperation = 'source-over';
    // Velo para que el texto se lea: desde la izquierda en escritorio, desde abajo en móvil
    if (this.variant === 'suave') return;
    var g;
    if (this.variant === 'equipo') {
      g = ctx.createRadialGradient(this.w / 2, this.h / 2, this.h * 0.1, this.w / 2, this.h / 2, Math.max(this.w, this.h) * 0.75);
      g.addColorStop(0, 'rgba(0,0,0,0.1)');
      g.addColorStop(1, 'rgba(0,0,0,0.45)');
    } else if (this.variant === 'footer') {
      g = ctx.createLinearGradient(0, 0, 0, this.h);
      g.addColorStop(0, 'rgba(11,11,12,0.7)');
      g.addColorStop(0.4, 'rgba(11,11,12,0.3)');
      g.addColorStop(1, 'rgba(11,11,12,0.1)');
    } else if (this.w < 700) {
      g = ctx.createLinearGradient(0, this.h, 0, this.h * 0.35);
      g.addColorStop(0, 'rgba(0,0,0,0.92)');
      g.addColorStop(0.55, 'rgba(0,0,0,0.7)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
      g = ctx.createLinearGradient(0, 0, this.w * 0.62, 0);
      g.addColorStop(0, 'rgba(0,0,0,0.85)');
      g.addColorStop(0.6, 'rgba(0,0,0,0.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.w, this.h);
  };

  Scene.prototype.frame = function (now) {
    if (!this.running) return;
    var p = this.pointer;
    p.x += (p.tx - p.x) * 0.04;
    p.y += (p.ty - p.y) * 0.04;
    this.draw((now - this.start) / 1000);
    requestAnimationFrame(this.frame);
  };

  function init() {
    var list = document.querySelectorAll('canvas.novis-lines');
    for (var i = 0; i < list.length; i++) new Scene(list[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
