import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtertituloacadempleado'
})
export class FiltertituloacadempleadoPipe implements PipeTransform {
  transform(value: any, arg: any): any {
    if (!value) return [];
    const term = String(arg ?? '').trim().toLowerCase();
    if (term === '') return value;
    return value.filter((post: any) =>
      Object.values(post).some(v => v !== null && v !== undefined && String(v).toLowerCase().includes(term))
    );
  }
}
