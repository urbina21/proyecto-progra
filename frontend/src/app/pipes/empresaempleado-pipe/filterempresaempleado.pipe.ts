import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterempresaempleado'
})
export class FilterempresaempleadoPipe implements PipeTransform {
  transform(value: any, arg: any): any {
    if (!value) return [];
    if (arg === '' || arg.length < 3) return value;
    const resultPosts = [];
    for (const post of value) {
      if (
        (post.areaempresa && post.areaempresa.toLowerCase().indexOf(arg.toLowerCase()) > -1) ||
        String(post.idempleado).includes(arg) ||
        String(post.idempresa).includes(arg)
      ) {
        resultPosts.push(post);
      }
    }
    return resultPosts;
  }
}
