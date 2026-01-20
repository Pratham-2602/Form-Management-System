import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef,
  Renderer2
} from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h2>About Us</h2>
    <p #aboutParagraph>This is the about page.</p>
  `
})
export class AboutComponent implements AfterViewInit {

  @ViewChild('aboutParagraph') aboutParagraph!: ElementRef;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    console.log(this.aboutParagraph.nativeElement);

    // Safe DOM manipulation
    this.renderer.setStyle(
      this.aboutParagraph.nativeElement,
      'color',
      'blue'
    );
  }
}
