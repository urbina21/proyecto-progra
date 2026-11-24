import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterareaconocempleado'
})
export class FilterareaconocempleadoPipe implements PipeTransform {
  transform(value: any, arg: any): any {
    if (!value) return [];
    if (arg === '' || arg.length < 3) return value;
    const resultPosts = [];
    for (const post of value) {
      if (
        String(post.idempleado).includes(arg) ||
        String(post.idareaconocimiento).includes(arg)
      ) {
        resultPosts.push(post);
      }
    }
    return resultPosts;
  }
}
