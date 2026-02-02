using System.Web.Mvc;

namespace PDMS.Areas.ADL_V
{
    public class ADL_VAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "ADL_V";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "ADL_V_default",
                "ADL_V/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}