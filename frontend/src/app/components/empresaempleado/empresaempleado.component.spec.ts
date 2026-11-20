import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpresaempleadoComponent } from './empresaempleado.component';

describe('EmpresaempleadoComponent', () => {
  let component: EmpresaempleadoComponent;
  let fixture: ComponentFixture<EmpresaempleadoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmpresaempleadoComponent]
    });
    fixture = TestBed.createComponent(EmpresaempleadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
