
import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovieDirective implements OnChanges {

  @Input() appTrendingMovie!: number;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges() {

    if (this.appTrendingMovie >= 8.5) {

      this.renderer.setStyle(
        this.el.nativeElement,
        'border',
        '3px solid gold'
      );

    } else {

      this.renderer.removeStyle(
        this.el.nativeElement,
        'border'
      );

    }

  }

}
