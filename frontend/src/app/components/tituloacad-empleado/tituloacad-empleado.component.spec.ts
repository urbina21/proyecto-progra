import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TituloacadEmpleadoComponent } from './tituloacad-empleado.component';

describe('TituloacadEmpleadoComponent', () => {
  let component: TituloacadEmpleadoComponent;
  let fixture: ComponentFixture<TituloacadEmpleadoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TituloacadEmpleadoComponent]
    });
    fixture = TestBed.createComponent(TituloacadEmpleadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
