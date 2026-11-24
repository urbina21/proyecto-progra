import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterareaconocimiento'
})
export class FilterareaconocimientoPipe implements PipeTransform {
  transform(value: any, arg: any): any {
    if (!value) return [];
    if (arg === '' || arg.length < 3) return value;
    const resultPosts = [];
    for (const post of value) {
      if (post.nombre && post.nombre.toLowerCase().indexOf(arg.toLowerCase()) > -1) {
        resultPosts.push(post);
      }
    }
    return resultPosts;
  }
}
