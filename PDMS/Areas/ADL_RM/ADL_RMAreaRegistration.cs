using System.Web.Mvc;

namespace PDMS.Areas.ADL_RM
{
    public class ADL_RMAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "ADL_RM";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "ADL_RM_default",
                "ADL_RM/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}