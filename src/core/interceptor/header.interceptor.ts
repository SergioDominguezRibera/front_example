import { HttpInterceptorFn } from '@angular/common/http';

export const HeaderInterceptor: HttpInterceptorFn = (req, next) => {

  const httpReq = req.clone({
    setHeaders: {
      'Access-Control-Allow-Origin': '*'
    }
  });

  return next(httpReq);
};
