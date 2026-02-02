using System.Web.Mvc;

namespace PDMS.Areas.RA_FACTORY
{
    public class RA_FACTORYAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "RA_FACTORY";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "RA_FACTORY_default",
                "RA_FACTORY/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}