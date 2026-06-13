import { Request, Response, Router } from 'express';
import { Article } from "../database/models/article.model";
import { ModerationAudit } from "../database/models/moderation-audit.model";
import { User } from '../database/models/user.model';
import { authentication } from '../utilities/authentication';

const router: Router = Router();

router.post('/articles/:slug/approve', authentication.required, function (req: Request, res: Response, next) {
  User.findById(req.payload.id).then(function (user) {
    if (!user) {
      return res.sendStatus(401);
    }

    return Article.findOne({slug: req.params.slug})
      .populate('author')
      .then(function (article) {
        if (!article) {
          return res.sendStatus(404);
        }

        article.set('approved', true);
        article.set('moderated', true);
        article.set('status', 'approved');

        return article.save().then(function (savedArticle) {
          const moderationAudit = new ModerationAudit({
            articleSlug: savedArticle.slug,
            moderator  : user._id,
            action     : 'approve',
            reason     : req.body.reason || '',
          });

          return moderationAudit.save().then(function (audit) {
            return res.json({
              article        : savedArticle.toJSONFor(user),
              moderationAudit: {
                articleSlug: audit.articleSlug,
                moderator  : audit.moderator,
                action     : audit.action,
                reason     : audit.reason,
                timestamp  : audit.timestamp
              }
            });
          });
        });
      });
  }).catch(next);
});

export const AdminRoutes: Router = router;
