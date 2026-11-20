import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaconocEmpleadoComponent } from './areaconoc-empleado.component';

describe('AreaconocEmpleadoComponent', () => {
  let component: AreaconocEmpleadoComponent;
  let fixture: ComponentFixture<AreaconocEmpleadoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AreaconocEmpleadoComponent]
    });
    fixture = TestBed.createComponent(AreaconocEmpleadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
