$(document).ready(function () {
    // Update the copyright year.
    $("#year").text(new Date().getFullYear());

    var duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300;

    // 1. Fade in the page heading and introduction.
    $("main h1").fadeTo(0, 0).fadeTo(duration, 1);
    $(".objective, .page-heading p:last-child")
        .fadeTo(0, 0).delay(duration / 2).fadeTo(duration, 1);

    // 2. Search technical skills as the user types.
    $("#skill-filter").on("input", function () {
        var query = $(this).val().trim().toLowerCase();
        var count = 0;

        $(".skills-grid article").each(function () {
            var article = $(this);
            var articleCount = 0;

            article.find(".tags").each(function () {
                var list = $(this);
                var items = list.children("li");

                var matches = items.filter(function () {
                    return $(this).text().toLowerCase().includes(query);
                });

                items.hide();
                matches.show();

                list.toggle(matches.length > 0);
                list.prev("h3").toggle(matches.length > 0);
                articleCount += matches.length;
            });

            article.toggle(articleCount > 0);
            count += articleCount;
        });

        if (query === "") {
            $("#skill-status").text("");
        } else if (count === 0) {
            $("#skill-status").text("No matching skills found.");
        } else {
            $("#skill-status").text(count + (count === 1 ? " matching skill" : " matching skills"));
        }
    });

    // 3. Expand or collapse individual project descriptions.
    var detailButtons = $(".project .detail-button");
    detailButtons.attr("aria-expanded", "true");

    function setProjectDetails(button, open) {
        // In the new HTML, the details immediately follow the button.
        var details = button.next(".project-details");

        if (open) {
            details.stop(true, true).slideDown(duration);
            button.html("Hide project details <span>−</span>");
        } else {
            details.stop(true, true).slideUp(duration);
            button.html("Show project details <span>+</span>");
        }

        button.attr("aria-expanded", String(open));
    }

    function updateToggleAll() {
        var anyOpen = detailButtons.filter('[aria-expanded="true"]').length > 0;
        $("#toggle-all").text(anyOpen ? "Collapse all details" : "Expand all details");
        $("#toggle-all").attr("aria-expanded", String(anyOpen));
    }

    detailButtons.on("click", function () {
        var button = $(this);
        var isOpen = button.attr("aria-expanded") === "true";

        setProjectDetails(button, !isOpen);
        updateToggleAll();
    });

    // 4. Expand or collapse all three project descriptions.
    updateToggleAll();

    $("#toggle-all").on("click", function () {
        var openAll = $(this).attr("aria-expanded") !== "true";

        detailButtons.each(function () {
            setProjectDetails($(this), openAll);
        });

        updateToggleAll();
    });

    // 5. Show the back-to-top button when scrolling down.
    var topButton = $("#back-to-top");
    var topVisible = false;

    function updateTopButton() {
        var shouldShow = $(window).scrollTop() > 180;

        if (shouldShow === topVisible) {
            return;
        }

        topVisible = shouldShow;

        if (shouldShow) {
            topButton.stop(true, true).fadeIn(duration);
        } else {
            topButton.stop(true, true).fadeOut(duration);
        }
    }

    $(window).on("scroll", updateTopButton);
    updateTopButton();

    // 6. Smoothly scroll back to the top of the page.
    topButton.on("click", function () {
        $("html, body").stop(true).animate({ scrollTop: 0 }, duration * 2);
    });

    // 7. Highlight skill and technology tags on hover.
    $(".tags li").on("mouseenter", function () {
        $(this).addClass("tag-highlight");
    }).on("mouseleave", function () {
        $(this).removeClass("tag-highlight");
    });
});
