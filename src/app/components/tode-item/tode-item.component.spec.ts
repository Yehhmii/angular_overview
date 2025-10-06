import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodeItemComponent } from './tode-item.component';

describe('TodeItemComponent', () => {
  let component: TodeItemComponent;
  let fixture: ComponentFixture<TodeItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodeItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodeItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
