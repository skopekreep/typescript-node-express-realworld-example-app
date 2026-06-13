import { Router } from 'express';
import { TagRoutes } from './tag-routes';
import { UsersRoutes } from './users-routes';
import { ProfilesRoutes } from './profiles-routes';
import { ArticlesRoutes } from './articles-routes';
import { AdminRoutes } from './admin-routes';


const router: Router = Router();


router.use('/tags', TagRoutes);
router.use('/', UsersRoutes);
router.use('/profiles', ProfilesRoutes);
router.use('/articles', ArticlesRoutes);
router.use('/admin', AdminRoutes);


export const MainRouter: Router = router;
