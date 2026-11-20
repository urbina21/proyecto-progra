import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaconocimientoComponent } from './areaconocimiento.component';

describe('AreaconocimientoComponent', () => {
  let component: AreaconocimientoComponent;
  let fixture: ComponentFixture<AreaconocimientoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AreaconocimientoComponent]
    });
    fixture = TestBed.createComponent(AreaconocimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
