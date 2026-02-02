using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP
{
    public class ADL_FPAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "ADL_FP";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "ADL_FP_default",
                "ADL_FP/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}