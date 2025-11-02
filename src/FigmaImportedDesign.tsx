import {
  Button,
  Header,
  HeaderContainer,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderGlobalBar,
  SkipToContent,
  Content,
  Tile,
  Dropdown,
  Grid,
  Column,
} from "@carbon/react";
import { ArrowRight } from "@carbon/icons-react";
import "./FigmaImport.css";

const FigmaImportedDesign = () => {
  const dropdownItems = [
    { id: "theme-1", text: "White Theme" },
    { id: "theme-2", text: "Gray 10 Theme" },
    { id: "theme-3", text: "Gray 90 Theme" },
    { id: "theme-4", text: "Gray 100 Theme" },
  ];

  return (
    <div className="figma-imported-design">
      {/* Navigation */}
      <HeaderContainer
        render={() => (
          <>
            <SkipToContent />
            <Header aria-label="Inclusive Design Lab">
              <HeaderName href="#" prefix="">
                Inclusive Design Lab
              </HeaderName>
              <HeaderNavigation aria-label="Primary Navigation">
                <HeaderMenuItem href="#">Blog</HeaderMenuItem>
                <HeaderMenuItem href="#">Contact Us</HeaderMenuItem>
                <HeaderMenuItem href="#">FAQs</HeaderMenuItem>
                <HeaderMenuItem href="#">About</HeaderMenuItem>
              </HeaderNavigation>
              <HeaderGlobalBar>
                <Dropdown
                  id="theme-selector"
                  titleText="Theme selector"
                  label="Theme selector"
                  items={dropdownItems}
                  itemToString={(item) => (item ? item.text : "")}
                />
              </HeaderGlobalBar>
            </Header>
          </>
        )}
      />

      <Content>
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Design With Empathy.
              <br />
              Build With Purpose
            </h1>
            <p className="hero-description">
              We help organisations design accessible, inclusive websites and
              apps that meet user needs and legal requirements. Because good
              design should leave no one behind.
            </p>
            <Button
              kind="primary"
              renderIcon={ArrowRight}
              className="hero-button"
            >
              Get Started
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-heading">
            <h2>Inclusive Design is good for business, better for everyone</h2>
          </div>
          <Grid className="stats-grid">
            <Column sm={4} md={8} lg={16} className="stats-numbers">
              <div className="stat-number">60%</div>
              <div className="stat-number">73%</div>
              <div className="stat-number">22%</div>
            </Column>
            <Column sm={4} md={8} lg={16} className="stats-descriptions">
              <div className="stat-description">
                <p>
                  6 out of 10 Irish businesses are unprepared for the European
                  Accessibility Act
                </p>
              </div>
              <div className="stat-description">
                <p>
                  Among the top 100 Irish companies, 73% have websites that are
                  not accessible
                </p>
              </div>
              <div className="stat-description">
                <p>
                  1.1 million people in Ireland have a disability, representing
                  a significant user base
                </p>
              </div>
            </Column>
          </Grid>
        </div>

        {/* Services Section */}
        <div className="services-section">
          <div className="services-header">
            <h2>Our Services</h2>
            <p>Peace of mind on your accessibility journey</p>
          </div>

          <Grid className="services-grid">
            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Subscription Management</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>

            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Design System Consulting</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>

            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Inclusive Design Workshops</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>
          </Grid>

          {/* Second row of services */}
          <Grid className="services-grid services-row-2">
            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Subscription Management</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>

            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Design System Consulting</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>

            <Column sm={4} md={4} lg={5}>
              <Tile>
                <h3>Inclusive Design Workshops</h3>
                <p>
                  We evaluate your designs for accessibility beyond checklists,
                  assessing contrast, flow, and layout to give practical,
                  annotated feedback before development.
                </p>
                <div className="tile-icon">
                  <ArrowRight size={20} />
                </div>
              </Tile>
            </Column>
          </Grid>
        </div>
      </Content>
    </div>
  );
};

export default FigmaImportedDesign;
